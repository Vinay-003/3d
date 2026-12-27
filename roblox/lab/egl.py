import os, pathlib,subprocess as sp
pathlib.Path('/tmp/10_nvidia.json').write_text('{"file_format_version":"1.0.0","ICD":{"library_path": "libEGL_nvidia.so.0"}}')
os.environ['__EGL_VENDOR_LIBRARY_FILENAMES']='/tmp/10_nvidia.json'
os.environ['__GLX_VENDOR_LIBRARY_NAME']='nvidia'
print(sp.getoutput('vulkaninfo --summary 2>&1|tail -16; LD_DEBUG=libs vulkaninfo --summary 2>&1|grep -E "error|nvidia|ERROR" |tail -20'))
