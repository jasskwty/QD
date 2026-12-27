"""قطعة طريق طولها ٤٠م لكل عالم، تتكرر بـ InstancedMesh. إضاءتها مخبوزة بـ Path Tracing (Cycles):
   <t><v>_d.webp ضوء السماء وارتداده، <t><v>_g.webp ضوء اللمبات والحمم والكريستال بالليل."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
import random
t, v, OUT = sys.argv[-3:]; v = int(v); rnd = random.Random(v*97+ord(t[0])); L = 40; SPP = 96; RES = 1024
U = rnd.uniform; reset(SPP); s = Kit(); f = Kit()     # s: صلب بخريطة إضاءة، f: نبات يتحرك مع الهوا
def ground(mat, x0, x1, col, z=lambda x, y: 0, nx=6, ny=20, cf=None):
    xs, ys = np.linspace(x0, x1, nx+1), np.linspace(0, L, ny+1); V = [(x, y, z(x, y)) for y in ys for x in xs]; W = nx+1
    F = [(j*W+i, j*W+i+1, (j+1)*W+i+1, (j+1)*W+i) for j in range(ny) for i in range(nx)]; c = None if cf is None else np.array([hexc(cf(*p)) for p in V]); s.raw(V, F, mat, col, True, cols=c)
per = lambda x, y, sc, sd=0: noise.noise(Vector((x*sc, math.cos(y*2*math.pi/L)*L/6.283*sc+sd, math.sin(y*2*math.pi/L)*L/6.283*sc)))   # ضجيج يلف مع القطعة
def hills(x0, x1, mat, col, h, nx=12, ny=26, sc=.12, sd=0, cf=None):
    d = abs(x1-x0); ground(mat, min(x0, x1), max(x0, x1), col, lambda x, y: (lambda k: k*k*h*(.62+.5*per(x, y, sc, sd))+per(x, y, .5, sd)*.14*min(1, k*6))(abs(x-(x0 if abs(x0) < abs(x1) else x1))/d), nx, ny, cf)

# ---------------- الكويت: شارع الخليج ----------------
def building(x, y, w, d, h, col, tw=0):
    sd = -1 if x > 0 else 1; s.box('wall', col, (x, y, h/2), (w, d, h), b=.12); s.box('wall', '#f7efe0', (x, y, h+.12), (w+.3, d+.3, .3), b=.06); s.box('wall', col, (x, y, h+.55), (w*.45, d*.4, .8), b=.08); fl = int((h-3.2)/2.9); X = x+sd*(w/2)
    n = max(2, int(d/2.1))
    for i in range(fl):
        z = 4.5+i*2.9
        for j in range(n):
            yy = y-d/2+(j+.5)*d/n; lit = rnd.random() < .55; s.box('window', '#ffd99a' if lit else '#3c5676', (X+sd*.01, yy, z), (.08, d/n*.52, 1.5), b=0); s.box('wall', '#fbf4e6', (X+sd*.05, yy, z-.84), (.24, d/n*.68, .12), b=0)
            if tw == 1 and i % 2 == 0: s.box('wall', '#fbf4e6', (X+sd*.45, yy, z-.95), (.9, d/n*.8, .12), b=.03); s.box('glass', '#8fd3e8', (X+sd*.87, yy, z-.5), (.05, d/n*.78, .75), b=0)
        for e in (-1, 1): # واجهات تواجه الراكض
            for q in range(max(1, int(w/2.4))): s.box('window', '#ffd99a' if rnd.random() < .5 else '#3c5676', (x-w/2+(q+.5)*w/max(1, int(w/2.4)), y+e*(d/2+.01), z), (1.1, .08, 1.5), b=0)
    c = rnd.choice(['#e8322f', '#12877c', '#ff9d1f', '#2a62d6', '#b23b8f']); s.box('window', '#ffe7b0', (X+sd*.02, y, 1.45), (.08, d*.82, 2.1), b=0); s.box('shiny', c, (X+sd*.12, y, 3.05), (.24, d*.9, .75), b=.05); s.box('glowy', '#fff1c4', (X+sd*.26, y, 3.05), (.04, d*.42, .22), b=0)
    for j in range(int(d/1.0)): s.box('cloth', c if j % 2 else '#fff6e6', (X+sd*.75, y-d*.45+(j+.5)*d*.9/int(d/1.0), 2.5), (1.4, d*.9/int(d/1.0), .06), rot=(0, sd*20, 0), b=0)
    if tw: # برجيل
        for q in (-1, 1): s.box('wall', '#e8d3ac', (x+q*w*.25, y+d*.25, h+1.3), (.9, .9, 2.4), b=.05); [s.box('window', '#2b2a33', (x+q*w*.25+k*.46, y+d*.25, h+1.7), (.03, .5, 1.1), b=0) for k in (-1, 1)]
def palm(x, y, h, sd=0):
    pts = [(x+.35*math.sin(z*.35+sd), y+.2*math.sin(z*.3+sd), z*h) for z in np.linspace(0, 1, 9)]; s.tube('bark', '#a57a4c', pts, [.24-.09*i/8+(.03 if i % 2 else 0) for i in range(9)], 10); T = Vector(pts[-1])
    for i in range(13):
        a = i*2.4+sd; ln = U(1.9, 2.5); dr = U(.9, 1.5); up = .75-.05*i; V, F = [], []
        for q in range(7):
            p = q/6; r = ln*p; z = up*math.sin(p*2.2)*.9-dr*p*p*1.1; w = .34*math.sin(min(1, p*1.15+.12)*math.pi)**.7+.01; c = Vector((math.cos(a)*r, math.sin(a)*r, z)); n = Vector((-math.sin(a), math.cos(a), 0)); V += [T+c+n*w+Vector((0, 0, -.13)), T+c, T+c-n*w+Vector((0, 0, -.13))]
        for q in range(6): F += [(q*3, q*3+1, q*3+4, q*3+3), (q*3+1, q*3+2, q*3+5, q*3+4)]
        f.raw(V, F, 'leaf', rnd.choice(['#5f9a34', '#78b23f', '#4a8530']), True)
    for i in range(6): a = i*1.05; f.add('ball', 'leaf', '#b5651d', (T.x+.24*math.cos(a), T.y+.24*math.sin(a), T.z-.3), sc=(.11, .11, .2), u=8, v=6)
def lamp(x, y, sd, col='#ffd58a', st='#3a4256'): s.add('cyl', 'metal', st, (x, y, .3), n=10, a=.2, b=.12, h=.6); s.tube('metal', st, [(x, y, .5), (x, y, 4.4), (x-sd*.35, y, 5.2), (x-sd*1.3, y, 5.4)], .075, 8); s.add('ball', 'glowy', col, (x-sd*1.35, y, 5.22), sc=(.34, .2, .13), u=14, v=8)
def eng():
    ground('road', -3.95, 3.95, '#59606e', nx=6, ny=20)
    for x in (-1.25, 1.25): [s.box('shiny', '#fff4d6', (x, 1+i*2.5, .005), (.13, 1.2, .02), b=0) for i in range(16)]
    for q in (-1, 1): s.box('shiny', '#ffc62e', (q*3.7, 20, .005), (.13, 40, .02), b=0); s.box('wall', '#dcd7cb', (q*4.12, 20, .09), (.34, 40, .32), b=0)
    ground('wall', 4.28, 8.1, '#d9c7a4', lambda x, y: .2, 4, 20); ground('wall', -7.4, -4.28, '#dfcda9', lambda x, y: .2, 4, 20)
    for i in range(20): s.box('wall', ('#c58f62', '#e9dcbd')[i % 2], (6.2, 1+i*2, .205), (3.2, .5, .03), b=0); s.box('wall', ('#2d8c9b', '#e9dcbd')[i % 2], (-5.8, 1+i*2, .205), (2.4, .5, .03), b=0)
    y = 0; cs = ['#e9c98f', '#f2dfb8', '#d99f6c', '#e6b9a0', '#cfd8dc', '#f0cf8a']; rnd.shuffle(cs); i = 0
    for d, h in ((9.2, U(9, 13)), (7.6, U(14, 21)), (10.4, U(8, 11)), (8.4, U(16, 25))): building(8.2+U(3.6, 4.2), y+d/2+.5, 7.6, d, h, cs[i], i % 2); y += d+.9; i += 1
    for i in range(4): s.box('wall', cs[i], (24+U(-1, 2), 5+i*10, 9+i % 3*4), (9, 8.6, 18+i % 3*8), b=.1); [s.box('window', '#ffd99a' if rnd.random() < .5 else '#3c5676', (19.2+U(-.1, .1)*0+(.0), 2+i*10+q*2, 14+w*3), (.4, 1.1, 1.6), b=0) for q in range(4) for w in range(3)]
    s.box('wall', '#f4ead4', (-7.55, 20, .5), (.35, 40, .7), b=.0); [s.box('wall', '#f4ead4', (-7.55, 2+i*4, .72), (.5, .5, 1.05), b=.05) for i in range(10)]
    hills(-7.7, -15, 'sand', '#f3d79b', -1.0, 8, 24)
    for i in range(3): palm(-6.4, 4+i*13+v*2, U(4.6, 5.8), i+v*3); palm(5.1, 9.5+i*13+v, U(4.4, 5.6), i+7+v)
    for q, a in ((-1, 0), (1, 10)): [lamp(q*4.7, 10+a+i*20, q) for i in range(2)] if a == 0 else [lamp(q*4.7, 0.5+i*20, q) for i in range(2)]
    if v == 0:
        for i in range(2): s.box('wood' if False else 'bark', '#b57b45', (-5.1, 9+i*20, .62), (.6, 1.9, .1), b=.03); [s.box('metal', '#3a4256', (-5.1, 9+i*20+k*.7, .4), (.5, .08, .4), b=.02) for k in (-1, 1)]
    else:
        s.tube('metal', '#3a4256', [(-4.6, 22, .2), (-4.6, 22, 6), (-4.2, 22, 7), (4.2, 22, 7), (4.6, 22, 6), (4.6, 22, .2)], .16, 10); s.box('shiny', '#0f5fae', (0, 22, 6.9), (5.4, .22, 1.35), b=.06); s.box('glowy', '#fff1c4', (0, 21.86, 7.42), (5.0, .05, .08), b=0); [s.add('ball', 'glowy', ('#ff4b55', '#ffc62e', '#35c96b', '#3d9bff')[i % 4], (-4+i*.62, 22, 6.05-.35*math.sin(i*.62/8*math.pi)), sc=.11, u=8, v=6) for i in range(14)]

# ---------------- وادي الحمم ----------------
def column(x, y, h, r, c): s.add('cyl', 'rock', c, (x, y, h/2-.3), rot=(0, 0, U(0, 60)), n=6, a=r, b=r*.96, h=h+.6, mods=(('bev', .05, 1),), smooth=False)
def cry(x, y, z, k, c, n=5):
    for i in range(n): a = i*2.5; s.add('cyl', 'crystal', c, (x+.3*k*math.cos(a), y+.3*k*math.sin(a), z), rot=(26*math.sin(a)*-1, 26*math.cos(a), i*30), n=6, a=.17*k, b=.03*k, h=(1.5+.8*(i % 3))*k, smooth=False)
def geo():
    tone = lambda x, y: tuple(np.array(hexc('#b0714e'))*(.75+.5*per(x, y, .35, 3))); ground('rock', -4.0, 4.0, '#8a7468', nx=8, ny=20, cf=lambda x, y, z: tuple(np.array(hexc('#8f7a6e'))*(.85+.3*per(x, y, .4))))
    for q in (-1, 1):
        [s.box('metal', '#5b4a45', (q*1.25, 1+i*2, .02), (.16, 1.7, .05), b=0) for i in range(20)]
        ground('lavaflow', q*4.0 if q > 0 else -6.3, 6.3 if q > 0 else -4.0, '#ffffff', lambda x, y: -.45, 4, 20)
        for i in range(20): s.add('ico', 'rock', '#6e4a3d', (q*(4.15+U(-.1, .15)), i*2+U(0, 1), -.12), sc=(U(.35, .6), U(.7, 1.2), U(.25, .42)), rough=.3, rs=2, seed=i, n=2, smooth=False, rot=(0, 0, U(0, 90)))
        hills(q*6.2, q*26, 'rock', '#a2654a', 17, 12, 24, .16, q*5+v*9, lambda x, y, z: tuple(np.array(hexc('#c07a4e' if int((z+per(x, y, .4)*1.2)*.8) % 3 else '#7e4437'))*(.8+.35*per(x, y, .3))))
        for i in range(9):
            y0 = i*4.4+U(0, 1.5); [column(q*(7.6+U(0, 1.6)+k*.95), y0+U(-.6, .6)+(k % 2)*.7, U(1, 3.4)+k*1.1, .62, rnd.choice(['#6b5550', '#80635a', '#594743'])) for k in range(4)]
        for i in range(3): cry(q*(6.9+U(0, 1)), 5+i*13+U(-2, 2), .5, U(.8, 1.4), '#ff9d3c' if (i+v) % 2 else '#39d0ff')
        for i in range(5): s.add('ico', 'rock', '#8d5b48', (q*U(11, 19), U(2, 38), U(3, 8)), sc=U(1.4, 2.8), rough=.34, rs=1.4, seed=i+20, n=3, smooth=False)
    yy = 24 if v == 0 else 10; s.add('ico', 'rock', '#9c6248', (0, yy, 8.8), sc=(8.8, 1.7, 1.25), rough=.26, rs=1.7, seed=4+v, n=4, smooth=False); [s.add('ico', 'rock', '#84503f', (q*8.4, yy, 4.2), sc=(1.7, 1.8, 5.6), rough=.24, rs=1.5, seed=8+q, n=4, smooth=False) for q in (-1, 1)]; [s.add('cyl', 'crystal', '#ffb14d', (-4+i*1.35, yy, 7.35), rot=(180, 0, 0), n=6, a=.17, b=.02, h=1.0+.6*(i % 3), smooth=False) for i in range(7)]
    for q in (-1, 1): [(s.tube('metal', '#4d3a35', [(q*4.6, 6+i*20, -.4), (q*4.6, 6+i*20, 3), (q*4.2, 6+i*20, 3.3)], .07, 8), s.box('gold', '#d19a2c', (q*4.1, 6+i*20, 3.3), (.34, .34, .08), b=.02), s.box('glowy', '#ffb450', (q*4.1, 6+i*20, 3.02), (.22, .22, .36), b=.04)) for i in range(2)]

# ---------------- غابة الكلوروفيل ----------------
def tree(x, y, h, r, sd):
    pts = [(x+.5*math.sin(p*2+sd)*p, y+.4*math.sin(p*3+sd)*p, h*p) for p in np.linspace(0, 1, 8)]; s.tube('bark', rnd.choice(['#8a5d38', '#76502f', '#9a6b42']), pts, [r*(1.6-1.0*min(1, p*3.2)) if p < .2 else r*(1-.45*p) for p in np.linspace(0, 1, 8)], 12)
    for i in range(6): a = i*1.05+sd; s.tube('bark', '#76502f', [(x+math.cos(a)*r*.7, y+math.sin(a)*r*.7, .7), (x+math.cos(a)*r*1.7, y+math.sin(a)*r*1.7, .16), (x+math.cos(a)*r*2.7, y+math.sin(a)*r*2.7, -.1)], [r*.3, r*.2, .04], 7)
    T = Vector(pts[-1])
    for i in range(7): a = i*2.4; q = (i/6)**.5*r*4.2; f.add('ico', 'leaf', rnd.choice(['#3f9a3a', '#5cb843', '#2e8443', '#86cc48']), (T.x+q*math.cos(a), T.y+q*math.sin(a), T.z+U(-.6, 1.0)*r*2), sc=(r*3.0, r*3.0, r*2.1), rough=.38, rs=2.4, seed=i+sd, n=3)
def fern(x, y, z, k, c):
    for i in range(7):
        a = i*.9+x; V, F = [], []
        for q in range(5): p = q/4; r = k*p; w = .13*k*math.sin(min(1, p+.18)*math.pi)**.8+.004; c0 = Vector((x+math.cos(a)*r, y+math.sin(a)*r, z+k*(.95*p-.95*p*p*1.05))); n = Vector((-math.sin(a), math.cos(a), 0))*w; V += [c0+n, c0-n]
        f.raw(V, [(q*2, q*2+1, q*2+3, q*2+2) for q in range(4)], 'leaf', c)
def mush(x, y, z, k, c): s.lathe('skin', '#fff2dd', [(.13*k, 0), (.09*k, .3*k), (.08*k, .75*k)], (x, y, z), n=12); s.lathe('mush', c, [(.02*k, .66*k), (.42*k, .62*k), (.47*k, .72*k), (.36*k, .95*k), (.15*k, 1.08*k), (0, 1.1*k)], (x, y, z), n=18); [s.add('ball', 'glowy', '#eafff0', (x+.27*k*math.cos(a), y+.27*k*math.sin(a), z+.96*k), sc=.05*k, u=8, v=6) for a in (0, 1.3, 2.6, 3.9, 5.2)]
def bio():
    ground('moss', -4.0, 4.0, '#ffffff', lambda x, y: .02*per(x, y, .9), 8, 20)
    for i in range(20):
        for l in (-2.5, 0, 2.5): s.add('cyl', 'rock', rnd.choice(['#b9b49c', '#a5a68c', '#c7bea2']), (l+U(-.12, .12), 1+i*2+U(-.1, .1), -.02), rot=(0, 0, U(0, 90)), sc=(U(.8, .95), U(.75, .9), 1), n=9, a=1, b=.94, h=.12, mods=(('bev', .03, 1),), smooth=False)
    for q in (-1, 1):
        hills(q*3.95, q*30, 'moss', '#dfffc0', 9, 12, 24, .12, q*4+v*7)
        for i in range(14): s.add('ico', 'rock', '#8c9479', (q*(4.3+U(0, .5)), i*2.9+U(0, 1), .1), sc=(U(.3, .6), U(.4, .8), U(.25, .5)), rough=.25, rs=2, seed=i, n=2, rot=(0, 0, U(0, 90)))
        for i in range(4): tree(q*(6.6+U(0, 1.2)), 5+i*10+U(-2, 2)+(2 if q > 0 else 0), U(7.5, 11), U(.5, .75), i*3+v*5+q)
        for i in range(5): tree(q*U(12, 21), 4+i*8+U(-2, 2), U(9, 15), U(.6, .95), i*5+v*3+q)
        for i in range(17): fern(q*U(4.7, 7.6), i*2.35+U(0, 1), .1, U(.7, 1.35), rnd.choice(['#4fae3d', '#79cc48', '#3a9448']))
        for i in range(6): mush(q*U(4.6, 6.2), 3+i*6.4+U(-1.5, 1.5), .08, U(.6, 1.7), ('#ff5a4d', '#39d8ff', '#ffb02e', '#c56bff')[(i+v) % 4])
    if v == 1: [s.tube('bark', '#7d5533', [(-5.6, 20+j, -.3), (-5.2, 20-j, 3.5), (-3, 20+j, 6.4+j), (0, 20-j, 7.3), (3, 20+j, 6.6), (5.3, 20-j, 3.4+j), (5.7, 20+j, -.3)], [.6, .5, .42, .4, .42, .5, .62], 12) for j in (-.35, .35)]; [f.add('ico', 'leaf', ('#5cb843', '#86cc48')[i % 2], (-4.2+i*.95, 20+.3*math.sin(i*3), 7.3-abs(i-4.4)*.32), sc=(.9, 1.1, .6), rough=.35, rs=2.5, seed=i, n=2) for i in range(10)]

# ---------------- محطة المقذوفات ----------------
def phys():
    ground('metal', -4.0, 4.0, '#8b93b8', nx=6, ny=20)
    for x in (-1.25, 1.25): s.box('glowy', '#39e6ff', (x, 20, .005), (.07, 40, .02), b=0)
    for q in (-1, 1):
        s.box('metal', '#3b4268', (q*4.25, 20, .16), (.55, 40, .5), b=0); s.box('glowy', '#ff5fa8' if q > 0 else '#7d6bff', (q*3.96, 20, .3), (.05, 40, .1), b=0); ground('metal', min(q*4.5, q*9), max(q*4.5, q*9), '#59608c', lambda x, y: -.2, 4, 20); ground('metal', min(q*9, q*30), max(q*9, q*30), '#454c78', lambda x, y: -2.5, 4, 10)
        for i in range(5):
            y = 4+i*8; s.box('metal', '#6f79a8', (q*5.4, y, 3.4), (.7, .9, 7.2), b=.1); s.tube('metal', '#8b95c4', [(q*5.4, y, 6.8), (q*7.6, y, 8.4), (q*10.5, y, 8.6)], .22, 8); s.box('glowy', '#39e6ff', (q*5.03, y, 3.6), (.05, .12, 4.6), b=0); s.box('metal', '#39405e', (q*5.4, y, .3), (1.2, 1.4, .8), b=.1)
        for z, r in ((1.1, .24), (1.75, .15), (5.4, .2)): s.tube('metal', ('#d98a3a', '#c9d2ea', '#8b95c4')[int(z) % 3], [(q*6.3, y, z) for y in np.linspace(0, 40, 9)], r, 10, caps=False)
        for i in range(4):
            y = 7+i*10+U(-1, 1); k = (i+v+(q > 0)) % 4
            if k == 0: s.lathe('metal', '#c9d2ea', [(2.0, -2.5), (2.0, 3.6), (1.7, 4.5), (.9, 5.2), (0, 5.4)], (q*10.2, y, 0), n=28); [s.tube('metal', '#ff8a3c', [(q*10.2+2.04*math.cos(a), y+2.04*math.sin(a), z) for a in np.linspace(0, 6.283, 29)], .08, 6, caps=False) for z in (.4, 2.4, 3.4)]; s.box('glowy', '#39e6ff', (q*8.16, y, 1.6), (.05, 1.2, .5), b=0)
            elif k == 1: s.box('metal', '#5e6796', (q*10.6, y, 2.2), (3.6, 6.4, 9.4), b=.2); [s.box('window', '#ffd99a' if rnd.random() < .6 else '#29406b', (q*8.77, y-2.4+j*1.2, 1+w*1.4), (.08, .8, .8), b=0) for j in range(5) for w in range(4)]
            elif k == 2: s.add('cyl', 'metal', '#6f79a8', (q*9.8, y, 1), n=14, a=1.1, b=.5, h=5, mods=(('bev', .08, 2),)); s.lathe('metal', '#e6ebf8', [(0, 0), (1.2, .18), (2.2, .75), (2.7, 1.5), (2.62, 1.52), (2.1, .85), (1.1, .32), (0, .16)], (q*9.6, y, 4.0), rot=(0, -q*42, 30), n=30); s.tube('metal', '#ff8a3c', [(q*9.6, y, 4.2), (q*8.3, y+.7, 5.7)], .06, 6); s.add('ball', 'glowy', '#ff5f8f', (q*8.25, y+.72, 5.75), sc=.17, u=10, v=8)
            else: # مدفع مقذوفات
                s.box('metal', '#39405e', (q*9.6, y, .1), (3, 3.4, 1.4), b=.15); s.lathe('metal', '#ff8a3c', [(0, -1.5), (.9, -1.4), (.95, .5), (.72, 1.0), (.66, 4.4), (.86, 4.5), (.86, 4.95), (.55, 4.95), (.5, 3)], (q*9.4, y, 2.1), rot=(-46, 0, q*18), n=24); s.add('ball', 'glowy', '#ffb347', (q*9.4+(-q*.95), y+3.05, 5.15), sc=.42, u=12, v=8)
        for i in range(4): h = U(12, 30); s.box('metal', ('#4d5588', '#5e4d93', '#3f4a7d')[i % 3], (q*U(18, 26), 5+i*10, h/2-3), (U(4, 7), 6, h), b=.2); [s.box('window', rnd.choice(['#ffd99a', '#8fe8ff', '#29406b']), (q*15.2, 2+i*10+j*1.7, 2+w*2.2), (.3, .9, .9), b=0) for j in range(4) for w in range(5) if rnd.random() < .75]
    y = 14 if v == 0 else 30; s.tube('metal', '#6f79a8', [(-5.4, y, -.2), (-5.4, y, 6.4), (-4.3, y, 7.8), (4.3, y, 7.8), (5.4, y, 6.4), (5.4, y, -.2)], .4, 12); s.tube('glowy', '#ff5fa8' if v else '#39e6ff', [(-4.95, y, .4), (-4.95, y, 6.2), (-4.1, y, 7.32), (4.1, y, 7.32), (4.95, y, 6.2), (4.95, y, .4)], .055, 8)

{'eng': eng, 'geo': geo, 'bio': bio, 'phys': phys}[t]()
A = s.build('solid', .25); obs = [A]; scn = bpy.context.scene
if f.n: B = f.build('foliage', .25); obs.append(B)
# خامات الخبز
def bakemat(m, glow):
    m.use_nodes = True; n = m.node_tree; n.nodes.clear(); o = n.nodes.new('ShaderNodeOutputMaterial'); c = n.nodes.new('ShaderNodeVertexColor'); c.layer_name = 'Col'; em = m.name in ('glowy', 'lavaflow', 'crystal', 'mush', 'window')
    if em and glow: e = n.nodes.new('ShaderNodeEmission'); k = {'glowy': 34, 'lavaflow': 5, 'crystal': 4, 'mush': 3, 'window': 1.6}[m.name]; e.inputs[1].default_value = k; (n.links.new(c.outputs[0], e.inputs[0]) if m.name != 'lavaflow' else setattr(e.inputs[0], 'default_value', (1, .22, .03, 1)))
    else: e = n.nodes.new('ShaderNodeBsdfDiffuse'); n.links.new(c.outputs[0], e.inputs[0])
    n.links.new(e.outputs[0], o.inputs[0]); im = n.nodes.new('ShaderNodeTexImage'); im.image = IMG; n.nodes.active = im
IMG = bpy.data.images.new('lm', RES, RES, float_buffer=True, alpha=False); A.data.uv_layers.new(name='LM'); A.data.uv_layers.active = A.data.uv_layers['LM']; only(A); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=R(60), island_margin=.0016, area_weight=0); bpy.ops.object.mode_set(mode='OBJECT')
for o in list(obs):
    for d in (-L, L): c = bpy.data.objects.new('n', o.data); c.location.y = d; scn.collection.objects.link(c)
scn.view_layers[0].cycles.use_denoising = True; b = scn.render.bake; b.margin = 5; b.use_pass_color = False; b.use_pass_direct = b.use_pass_indirect = True; bg = scn.world.node_tree.nodes['Background']
def bake(glow, sfx, gain):
    for m in bpy.data.materials: bakemat(m, glow)
    bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 0 if glow else 1; only(A); A.data.uv_layers.active = A.data.uv_layers['LM']; bpy.ops.object.bake(type='DIFFUSE', target='IMAGE_TEXTURES')
    p = np.empty(RES*RES*4, np.float32); IMG.pixels.foreach_get(p); p = p.reshape(RES, RES, 4)[::-1, :, :3]*gain; from PIL import Image, ImageFilter
    q = np.where(p <= .0031308, p*12.92, 1.055*np.clip(p, 1e-6, None)**(1/2.4)-.055); im = Image.fromarray((np.clip(q, 0, 1)*255).astype(np.uint8)); im = im.filter(ImageFilter.MedianFilter(3)); im.save(f'{OUT}/{t}{v}_{sfx}.webp', quality=82, method=6); print(t, v, sfx, 'mean', p.mean(), 'max', p.max())
bake(False, 'd', 1.); bake(True, 'g', .5)
if f.n: bake_ao(B, 1.6, .75)
export(obs, f'{OUT}/{t}{v}.glb')
