import json,struct,numpy as np
import os
R3=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','3d','')
def glb(f):
    b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);return j,b[20+n+8:]
def acc(j,B,i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t={5126:'f4',5123:'u2',5121:'u1',5125:'u4'}[a['componentType']];k={'SCALAR':1,'VEC3':3,'VEC4':4,'MAT4':16,'VEC2':2}[a['type']]
    o=v.get('byteOffset',0)+a.get('byteOffset',0);return np.frombuffer(B,t,a['count']*k,o).reshape(a['count'],k).astype(float)
def qm(q):
    x,y,z,w=q;return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def world(j):
    N=j['nodes'];par={c:i for i,n in enumerate(N) for c in n.get('children',[])};W={}
    def L(n):
        m=np.eye(4)
        if 'matrix' in n:return np.array(n['matrix']).reshape(4,4).T
        m[:3,:3]=qm(n.get('rotation',[0,0,0,1]))*np.array(n.get('scale',[1,1,1]));m[:3,3]=n.get('translation',[0,0,0]);return m
    def w(i):
        if i not in W:W[i]=(w(par[i]) if i in par else np.eye(4))@L(N[i])
        return W[i]
    for i in range(len(N)):w(i)
    return {N[i].get('name'):W[i] for i in range(len(N))},{N[i].get('name'):(N[par[i]].get('name') if i in par else None) for i in range(len(N))}
