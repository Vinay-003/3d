import zipfile,glob
with zipfile.ZipFile('Kaliyagaon-source.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in ['scene.mjs','run.mjs','README.md','shots.md','lines','captions.ass','mix.py','verify.py','finish.sh','voices.py','mix.wav','package.json','package-lock.json']+glob.glob('v*-*.wav'):
  z.write(f)
 print(z.testzip(),len(z.namelist()))
