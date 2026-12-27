# Fresh Colab VM. Use Colab's own NVIDIA libraries.
import subprocess as sp
for command in ['npm install --no-audit --no-fund playwright@1.55.0','npx playwright install --with-deps chromium']:
 result=sp.run(command,shell=True,text=True,stdout=sp.PIPE,stderr=sp.STDOUT)
 print(result.stdout[-360:],flush=True)
 result.check_returncode()
