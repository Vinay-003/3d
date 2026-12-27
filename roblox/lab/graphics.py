import subprocess as sp, os, pathlib
print(sp.getoutput("""set -e
cd /tmp
url=https://developer.download.nvidia.com/compute/cuda/repos/ubuntu2404/x86_64
curl -fsSL "$url/libnvidia-gl-580_580.82.07-0ubuntu1_amd64.deb" -o nv.deb
dpkg-deb -x nv.deb /tmp/nv
ls nv/usr/lib/x86_64-linux-gnu/ | head -30
cat nv/usr/share/vulkan/icd.d/*"""),flush=True)
folder='/tmp/nv/usr/lib/x86_64-linux-gnu'
os.environ['VK_ICD_FILENAMES']='/tmp/nv/usr/share/vulkan/icd.d/nvidia_icd.json'
os.environ['LD_LIBRARY_PATH']=folder+':/usr/lib64-nvidia:'+os.getenv('LD_LIBRARY_PATH','')
print(sp.getoutput('vulkaninfo --summary 2>&1|tail -20; ls /usr/lib64-nvidia|grep -E "compiler|glvk|gpu"'))
