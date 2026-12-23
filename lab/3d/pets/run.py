import sys,importlib,glob; sys.path.insert(0,'/tmp/pet')
from lib import *
for f in sorted(glob.glob('/tmp/pet/pets[0-9]*.py')): importlib.import_module(f.split('/')[-1][:-3])
ids=sys.argv[1:] or sorted(REG,key=int)
for i in ids:
    n,fn=REG[i]; a=Animal(i,n); fn(a); a.build('/tmp/pet/out')
