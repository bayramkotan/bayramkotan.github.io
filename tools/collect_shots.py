#!/usr/bin/env python3
"""Collect app screenshots from the local project repos into assets/shots.

Usage:  python3 tools/collect_shots.py ~/Github          (Linux)
        python tools\\collect_shots.py C:\\Github          (Windows)

For each free app it looks for screenshots in the repo (docs/, screenshots/,
assets/ ...), copies up to three of them to assets/shots/<slug>-N.<ext> and
writes assets/shots/manifest.json, which free.html reads. Nothing is deleted
outside assets/shots, and nothing is written to the repos.
"""
import json, os, re, shutil, sys
from pathlib import Path

REPOS = {
    'qubitz': 'qubitz', 'neurz': 'neurz', 'mindz': 'mindz',
    'subatomic': 'SubAtomic', 'venvstudio': 'VenvStudio',
    'kontainy': 'kontainy', 'yandexdisk': 'yandexdisk',
    'cosmicstudio': 'CosmicStudio', 'darkflow': 'darkflow',
}
EXT = {'.png', '.jpg', '.jpeg', '.webp'}
SKIP_DIRS = {'.git', 'node_modules', 'target', 'dist', 'build', 'venv', '.venv',
             '__pycache__', 'site-packages', '.github', 'packaging', 'fonts', 'tests', 'test'}
SKIP_NAME = re.compile(r'icon|logo|favicon|badge|banner|social|sprite|og[-_.]|avatar|qr', re.I)
MAX_PER_APP = 3

def find_repo(base, name):
    for p in base.iterdir():
        if p.is_dir() and p.name.lower() == name.lower():
            return p
    return None

def score(path, repo):
    rel = '/' + path.relative_to(repo).as_posix().lower()
    s = 0
    if 'screenshot' in rel: s += 3
    if '/docs' in rel: s += 2
    if re.search(r'[/_-]en[/_.-]', rel): s += 2
    if re.search(r'[/_-](tr|ar|fa|de|fr|es|ru|zh|az)[/_.-]', rel): s -= 2
    if re.search(r'home|main|overview|hero|lesson|app', rel): s += 1
    return s

def candidates(repo):
    out = []
    for root, dirs, files in os.walk(repo):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for f in files:
            p = Path(root) / f
            if p.suffix.lower() not in EXT or SKIP_NAME.search(f):
                continue
            try:
                size = p.stat().st_size
            except OSError:
                continue
            if 15_000 <= size <= 6_000_000:
                out.append(p)
    out.sort(key=lambda p: (-score(p, repo), p.as_posix()))
    return out

def to_webp(src, dst):
    try:
        from PIL import Image
    except Exception:
        return False
    try:
        im = Image.open(src).convert('RGB')
        if im.width > 1600:
            im = im.resize((1600, round(im.height * 1600 / im.width)))
        im.save(dst, 'WEBP', quality=84)
        return True
    except Exception:
        return False

def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(1)
    base = Path(sys.argv[1]).expanduser()
    if not base.is_dir():
        print('Not a folder:', base); sys.exit(1)
    out = Path(__file__).resolve().parent.parent / 'assets' / 'shots'
    out.mkdir(parents=True, exist_ok=True)
    mf_path = out / 'manifest.json'
    manifest = {}
    if mf_path.exists():
        try: manifest = json.loads(mf_path.read_text())
        except Exception: manifest = {}
    for slug, repo_name in REPOS.items():
        repo = find_repo(base, repo_name)
        if not repo:
            print(f'{slug:13} repo not found in {base}'); continue
        picked, seen = [], set()
        for p in candidates(repo):
            if p.name.lower() in seen: continue
            seen.add(p.name.lower()); picked.append(p)
            if len(picked) == MAX_PER_APP: break
        if not picked:
            print(f'{slug:13} no screenshots found in {repo}'); manifest.pop(slug, None); continue
        for old in out.glob(f'{slug}-[0-9].*'):
            old.unlink()
        names = []
        for i, p in enumerate(picked, 1):
            dst = out / f'{slug}-{i}.webp'
            if not to_webp(p, dst):
                dst = out / f'{slug}-{i}{p.suffix.lower()}'
                shutil.copyfile(p, dst)
            names.append(dst.name)
            print(f'{slug:13} {dst.name:22} <- {p}')
        manifest[slug] = names
    mf_path.write_text(json.dumps(manifest, indent=1))
    print('manifest:', mf_path)

if __name__ == '__main__':
    main()
