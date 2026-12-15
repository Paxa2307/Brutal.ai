"""Generate shot images locally with FLUX.2 [klein] 4B on CPU (free, Apache-2.0).

Usage: gen_flux.py <episode_dir> <out_dir> [--variants N] [--size 1024x576] (--all | shot_id ...)

Prompts: visuals/prompts-flux.json overrides visuals/prompts-*.json per shot.
Memory: the text encoder (~8 GB) and the transformer (~8 GB) don't fit together in
15 GB RAM, so prompts are encoded first, the encoder is freed, then images are drawn.
Output: <out_dir>/<shot>_v<n>.png
"""
import gc, glob, json, os, re, sys, time, zlib, torch
from diffusers import Flux2KleinPipeline

REPO = 'black-forest-labs/FLUX.2-klein-4B'
STYLE = ('graphic novel illustration, bold black ink outlines, flat muted earthy colours, '
         'cinematic lighting, 16th-century feudal Japan (Sengoku period), historically accurate '
         'Japanese clothing, armour and architecture, clean readable composition, natural anatomy')
RULES = ('Composition rules: at most two or three people in sharp focus, any other people are distant '
         'silhouettes; every hand has five fingers and belongs to a visible arm; each person holds at most '
         'one weapon, held naturally; no floating or duplicated weapons, no merged bodies, no text or letters')

def args():
    a = sys.argv[1:]; ep, out = a[0], a[1]; v, size, ids = 1, '1024x576', []
    i = 2
    while i < len(a):
        if a[i] == '--variants': v = int(a[i + 1]); i += 2
        elif a[i] == '--size': size = a[i + 1]; i += 2
        elif a[i] == '--all': ids.append('*'); i += 1
        else: ids.append(a[i]); i += 1
    w, h = map(int, size.split('x'))
    return ep, out, v, w, h, ids

def load_prompts(ep):
    chars = json.load(open(f'{ep}/visuals/characters.json')); chars.pop('_style', None)
    p = {}
    for f in sorted(glob.glob(f'{ep}/visuals/prompts-[abc].json')): p.update(json.load(open(f)))
    fx = f'{ep}/visuals/prompts-flux.json'
    if os.path.exists(fx): p.update(json.load(open(fx)))
    return {k: re.sub(r'\{(\w+)\}', lambda m: chars[m.group(1)], v) for k, v in p.items()}

def main():
    ep, out, nv, W, H, ids = args()
    os.makedirs(out, exist_ok=True)
    prompts = load_prompts(ep)
    if '*' in ids:
        ids = [k for k, v in prompts.items() if not v.startswith(('INFO:', 'IMAGE:'))]
    ids = [k for k in ids if any(not os.path.exists(f'{out}/{k}_v{v}.png') for v in range(nv))]
    print('to draw:', len(ids), 'shots x', nv, flush=True)
    if not ids: print('DONE', flush=True); return
    torch.set_num_threads(os.cpu_count())
    texts = {k: f'{prompts[k]}. Style: {STYLE}. {RULES}.' for k in ids}
    # 1) encode prompts, then free the text encoder
    t = time.time()
    enc = Flux2KleinPipeline.from_pretrained(REPO, transformer=None, vae=None, torch_dtype=torch.bfloat16)
    embeds = {}
    with torch.no_grad():
        for k, txt in texts.items():
            embeds[k] = enc.encode_prompt(txt, device='cpu')[0]
    del enc; gc.collect()
    print('encoded', len(embeds), 'prompts in', round(time.time() - t), 's', flush=True)
    # 2) draw
    pipe = Flux2KleinPipeline.from_pretrained(REPO, text_encoder=None, tokenizer=None, torch_dtype=torch.bfloat16)
    pipe.set_progress_bar_config(disable=True)
    for k in ids:
        base = zlib.crc32(k.encode()) % 100000
        for v in range(nv):
            path = f'{out}/{k}_v{v}.png'
            if os.path.exists(path): continue
            t = time.time()
            img = pipe(prompt_embeds=embeds[k], width=W, height=H, num_inference_steps=4,
                       guidance_scale=1.0, generator=torch.Generator().manual_seed(base + v)).images[0]
            img.save(path)
            print(k, 'v', v, round(time.time() - t), 's', flush=True)
    print('DONE', flush=True)

if __name__ == '__main__':
    main()
