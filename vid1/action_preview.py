from pathlib import Path
from PIL import Image
frames=next(Path('.').glob('.frames-*/400.png')).parent
ids=[359,360,383,402,408,413,421,436]
out=Image.new('RGB',(800,712))
for i,j in enumerate(ids):
 x=Image.open(frames/f'{j}.png');x.thumbnail((200,356));out.paste(x,(200*(i%4),356*(i//4)))
out.save('action.jpg')
