"""Resolve a single numbered style for Atlas, Lite or native C++."""
import hashlib, json, os, subprocess, sys, tempfile, zipfile
from pathlib import Path

cache = Path(__file__).resolve().parent / '.cache'
kit = cache / 'code-to-video-cpp'
url = 'https://github.com/petergpt/cpp-3d-styles/releases/download/v1.0.0/code-to-video-cpp.zip'
digest = 'ae1e2c0af87b3a97db4d59a1a19b29490152afc77a35b8d6502191e5c657a882'

def setup():
    if (kit / 'scripts/styles.py').is_file():
        return
    cache.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=cache) as tmp:
        archive = Path(tmp) / 'kit.zip'
        subprocess.run(['curl','-fsSL','--retry','2',url,'-o',archive],check=True)
        if hashlib.sha256(archive.read_bytes()).hexdigest() != digest:
            sys.exit('Unexpected release checksum. Inspect the release before updating.')
        with zipfile.ZipFile(archive) as z:
            z.extractall(tmp)
        (Path(tmp)/kit.name).rename(kit)

def brief(number):
    if not number.isdecimal() or not 1 <= int(number) <= 630:
        sys.exit('Use a style number from 1 through 630.')
    d = json.loads((kit/'library/recipes'/f'{int(number)}.json').read_text())
    return dict(number=d['number'],style=d['style'],palette=d['visual']['palette'],
                mechanism=d['mechanism'],transfer=d['transfer'],risk=d['risk'],
                direction={k:d['recipe'].get(k) for k in
                           ('camera','light','surface','optics','timing','check')},
                source=url,license='MIT, petergpt and contributors (2026)')

if __name__ == '__main__':
    args=sys.argv[1:]
    if not args or args[0] not in ('find','show','code','extract','brief','setup'):
        sys.exit('Use style setup | find "description" | show N | code N | extract N DIR | brief N')
    setup()
    if args[0]=='brief':
        if len(args)!=2:
            sys.exit('Use style brief N')
        print(json.dumps(brief(args[1]),indent=2,ensure_ascii=False))
    elif args[0]!='setup':
        os.execv(sys.executable,[sys.executable,str(kit/'scripts/styles.py'),*args])
