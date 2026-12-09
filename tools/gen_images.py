"""Generate shot images locally with SDXL-Turbo (CPU).
Usage: gen_images.py <episode_dir> [shot_id ...]   (skips existing; ids force regen with new seed)"""
import glob, json, os, re, sys, time, zlib, torch
from diffusers import AutoPipelineForText2Image
ep = sys.argv[1]; force = sys.argv[2:]
chars = json.load(open(f'{ep}/visuals/characters.json'))
style = chars.pop('_style')
prompts = {}
for f in sorted(glob.glob(f'{ep}/visuals/prompts-*.json')):
    prompts.update(json.load(open(f)))
seeds = json.load(open(f'{ep}/visuals/seeds.json')) if os.path.exists(f'{ep}/visuals/seeds.json') else {}
os.makedirs(f'{ep}/images', exist_ok=True)
todo = [k for k, v in prompts.items() if not v.startswith(('INFO:', 'IMAGE:')) and (k in force or (not force and not os.path.exists(f'{ep}/images/{k}.png')))]
print('to generate:', len(todo), flush=True)
torch.set_num_threads(4)
pipe = AutoPipelineForText2Image.from_pretrained('stabilityai/sdxl-turbo', variant='fp16', torch_dtype=torch.bfloat16, low_cpu_mem_usage=True)
pipe.set_progress_bar_config(disable=True)
NEG = 'cigarette, smoking, table cloth, western furniture, text, watermark, signature, modern clothes, t-shirt, photo, blurry, deformed'
for k in todo:
    scene = re.sub(r'\{(\w+)\}', lambda m: chars[m.group(1)], prompts[k])
    if k in force: seeds[k] = seeds.get(k, zlib.crc32(k.encode()) % 100000) + 1
    seed = seeds.get(k, zlib.crc32(k.encode()) % 100000)
    t = time.time()
    img = pipe(prompt=scene + ', ' + style, prompt_2=style + ', ' + scene, negative_prompt=NEG,
               num_inference_steps=4, guidance_scale=0.0, width=896, height=512,
               generator=torch.Generator().manual_seed(seed)).images[0]
    img.save(f'{ep}/images/{k}.png')
    seeds[k] = seed
    json.dump(seeds, open(f'{ep}/visuals/seeds.json', 'w'), indent=0)
    print(k, round(time.time() - t), 's', flush=True)
print('DONE', flush=True)
