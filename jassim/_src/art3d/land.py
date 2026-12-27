"""معالم الأفق لكل عالم ← land_<t>.glb"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = sys.argv[-1]; reset(32)
def ball(k, x, z, r, n):   # كرة أبراج الكويت بأقراصها
    k.add('ball', 'wall', '#e9eef2', (x, 0, z), sc=r, u=36, v=22); c = ('#2f8fc4', '#38b6a8', '#7fc9e0', '#1f6fa8')
    for i in range(n): t = math.acos(1-2*(i+.5)/n); p = i*2.39996; d = Vector((math.sin(t)*math.cos(p), math.sin(t)*math.sin(p), math.cos(t))); q = d.to_track_quat('Z', 'Y').to_matrix().to_4x4(); V, F = shape('cyl', (), n=10, a=.52*r*3.4/n**.5, b=.4*r*3.4/n**.5, h=.18); k.raw(V, F, 'shiny', c[(i*7) % 4], False, Matrix.Translation(Vector((x, 0, z))+d*(r+.02)) @ q)
def eng(k):
    k.lathe('wall', '#f1f3f2', [(3.2, 0), (2.5, 8), (2.05, 22), (1.6, 44), (1.0, 62), (.5, 74), (.16, 84), (.04, 94)], n=28); ball(k, 0, 27, 6.4, 260); ball(k, 0, 47, 4.0, 150)
    k.lathe('wall', '#f1f3f2', [(2.7, 0), (2.1, 8), (1.7, 22), (1.2, 40), (.6, 54), (.14, 64), (.03, 72)], (17, 0, 0), n=26); ball(k, 17, 30, 5.6, 230); k.lathe('wall', '#f1f3f2', [(1.6, 0), (1.1, 18), (.7, 36), (.25, 50), (.03, 58)], (30, 0, 0), n=22); [k.add('ball', 'glowy', '#fff1c4', (30+1.3*math.cos(a), 1.3*math.sin(a), 6), sc=.3, u=8, v=6) for a in (0, 1.6, 3.1, 4.7)]
    for i in range(16): h = 8+((i*37) % 23); k.box('wall', ('#dcc6a0', '#c9d2d8', '#e8cfae')[i % 3], (52+i*7.5, 8*(i % 3), h/2), (6, 6, h), b=.1); [k.box('window', '#ffd99a' if (i+j+w) % 3 else '#3c5676', (52+i*7.5-2+j*2, 8*(i % 3)-3.02, 2+w*2.6), (1.1, .05, 1.4), b=0) for j in range(3) for w in range(int(h/2.8))]
def geo(k):
    pr = [(46, 0), (34, 9), (24, 20), (16, 33), (10.5, 44), (8.5, 48), (7, 47), (5, 43), (0, 42)]; n = 56; V = []
    for r, z in pr:
        for j in range(n): a = 6.2832*j/n; q = 1+.2*noise.fractal(Vector((math.cos(a)*2.2, math.sin(a)*2.2, z*.05)), 1, 2, 4); V.append((r*q*math.cos(a), r*q*math.sin(a), z+(noise.noise(Vector((math.cos(a)*3, math.sin(a)*3, z)))*2.2 if z else 0)))
    F = [(i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j) for i in range(len(pr)-1) for j in range(n)]; k.raw(V, F[:6*n], 'rock', '#8a4a3c', True); k.raw(V, F[6*n:], 'glowy', '#ff6a1a', True)
    for a0, w in ((-1.9, 1.5), (-1.35, 1.0), (-2.6, .9)): k.tube('glowy', '#ff5a14', [((r+.6)*(1+.2*noise.fractal(Vector((math.cos(a)*2.2, math.sin(a)*2.2, z*.05)), 1, 2, 4))*math.cos(a), (r+.6)*(1+.2*noise.fractal(Vector((math.cos(a)*2.2, math.sin(a)*2.2, z*.05)), 1, 2, 4))*math.sin(a), z) for r, z, a in ((8.6, 48.3, a0), (10.8, 43.5, a0+.05), (16.4, 32.5, a0-.04), (24.5, 19.5, a0+.08), (34.5, 8.6, a0-.02))], [w*.6, w*.8, w, w*1.3, w*.4], 8)
    for i in range(14): k.add('ico', 'rock', ('#7e4437', '#9a5a44')[i % 2], (-150+i*24, 30+20*(i % 3), 2), sc=(18, 14, 14+9*((i*5) % 4)), rough=.34, rs=1.6, seed=i+3, n=3, smooth=False)
def bio(k):
    k.tube('bark', '#7d5533', [(0, 0, -4), (1, 0, 10), (-1.5, 1, 24), (1, 0, 40)], [9, 5.2, 4.2, 3], 20); [k.tube('bark', '#7d5533', [(0, 0, 12), (12*math.cos(a), 6*math.sin(a), 5), (22*math.cos(a), 11*math.sin(a), -4)], [3.2, 1.9, .5], 10) for a in np.linspace(3.3, 6.1, 5)]
    for i in range(26): a = i*2.4; q = (i/25)**.5*25; k.add('ico', 'leaf', ('#3f9a3a', '#5cb843', '#2e8443', '#86cc48')[i % 4], (q*math.cos(a), q*math.sin(a)*.6, 46-q*.42+3*math.sin(i*3)), sc=(11, 10, 7), rough=.36, rs=2.4, seed=i, n=3)
    for i in range(16): k.add('ico', 'leaf', ('#2e8443', '#3f9a3a')[i % 2], (-160+i*22, 26+14*(i % 3), 3), sc=(17, 13, 12+6*((i*5) % 4)), rough=.3, rs=2.6, seed=i+40, n=3)
def phys(k):
    k.lathe('shiny', '#eef2fb', [(4.2, 6), (4.6, 14), (4.6, 38), (4.0, 48), (2.6, 57), (1.0, 63), (.12, 66)], n=32); k.lathe('shiny', '#ff5a3c', [(4.66, 30), (4.68, 30.2), (4.66, 34)], n=32); k.lathe('shiny', '#ff5a3c', [(2.62, 57), (1.0, 63.05), (.14, 66.2), (.02, 69)], n=32); k.add('cyl', 'glass', '#6fd6ff', (0, -4.5, 43), rot=(90, 0, 0), mods=(('bev', .2, 2),), n=24, a=1.5, b=1.5, h=.7)
    for a in (30, 150, 270): c, q = math.cos(R(a)), math.sin(R(a)); k.add('box', 'shiny', '#ff5a3c', (c*6, q*6, 9), rot=(0, 0, a), mods=(('bev', .2, 2),), fn=lambda x, y, z: (x, y, z-(x+2.5)*.9), s=(5, .7, 11))
    k.lathe('glowy', '#ff9a3c', [(2.8, 5.6), (3.4, 3.6), (2.4, 1), (0, -4)], n=24)
    for x in (10, 13.6): [k.box('metal', '#d0542e', (x, y, 27), (.6, .6, 56), b=0) for y in (-1.8, 1.8)]
    for z in range(2, 55, 5): [k.box('metal', '#d0542e', (11.8, y, z), (5.2, .35, .35), rot=(0, 38 if z % 2 else -38, 0), b=0) for y in (-1.8, 1.8)]; k.box('metal', '#d0542e', (11.8, 0, z+2.5), (4.2, 4.2, .35), b=0)
    for z in (20, 40): k.box('metal', '#8b95c4', (7.4, 0, z), (6, 1.4, 1.2), b=.1); k.add('ball', 'glowy', '#ff3b6b', (11.8, 0, 56.5), sc=.9, u=12, v=8)
    for i in range(22): h = 9+((i*31) % 29); x = -190+i*17+(9 if i > 10 else 0); k.box('metal', ('#4d5588', '#5e4d93', '#3f4a7d')[i % 3], (x, 24+9*(i % 3), h/2), (9, 9, h), b=.2); [k.box('window', '#ffd99a' if (i+j+w) % 3 else '#8fe8ff', (x-3+j*3, 24+9*(i % 3)-4.55, 2+w*3), (1.4, .05, 1.4), b=0) for j in range(3) for w in range(int(h/3.2)) if (i*j+w) % 4]
for t in ('eng', 'geo', 'bio', 'phys'): k = Kit(); globals()[t](k); o = k.build('land', .08); bake_ao(o, 6, .7); export([o], f'{OUT}/land_{t}.glb'); bpy.data.objects.remove(o)
