from pathlib import Path
import tiktoken
enc=tiktoken.get_encoding("o200k_base")
def count(s):return len(enc.encode(s,disallowed_special=()))
def file(path):return count(Path(path).read_text())
def line(label,a,b):print(f'{label:34} {a:7} {b:7}')
town='vendor/roblox-in-this-town/'
print('o200k_base estimates                 Atlas      R6')
line('Reusable helper source',file('avatar.mjs'),file('avatar.luau'))
line('One call, helper already loaded',count("avatar('Kavi')"),count("avatar('Kavi')"))
line('Four calls, helper already loaded',*[sum(count(f"avatar('{n}')") for n in ['Kavi','Lumen','Rook','Mira'])]*2)
line('Background reading (different scope)',file('../roblox/atlas/encore/cast.mjs'),file(town+'SKILL.md')+file(town+'references/characters_and_faces.md'))
print('Router alone',file('SKILL.md'))
print('All 26 upstream SKILL.md files',sum(file(p) for p in [*Path('vendor').glob('*/SKILL.md'),*Path('vendor').glob('*/skills/*/SKILL.md')]))
