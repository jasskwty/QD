"""الشخصية، الغراب، العوائق، البوابة، والقدرات ← props.glb"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = sys.argv[-1]; reset(48); obs = []
SUB1, SUB2 = (('sub', 1),), (('sub', 2),)
def done(k, name, ao=.5, kk=.8, uvs=.6):
    o = k.build(name, uvs); [setattr(x, 'hide_render', True) for x in obs]; bake_ao(o, ao, kk); obs.append(o); return o
OR, OR2, NAVY, SK, SK2, HAIR, WH, BK = '#ff6a1f', '#d94a0c', '#1b2650', '#c98a5a', '#a9673c', '#1c120d', '#f4f1ea', '#14131a'

# ================= الشخصية (الأمام = +Y) =================
k = Kit()  # الجذع: هودي + حقيبة. الأصل عند الحوض
def torso(x, y, z): w = 1+.16*math.sin((z+.5)*math.pi)-.10*max(0, z-.2)*2; return (x*w, y*(1+.10*math.sin((z+.4)*3)), z)
k.add('box', 'cloth', OR, (0, 0, .27), mods=(('bev', .14, 3), ('sub', 2)), fn=torso, s=(.46, .29, .58))
k.add('ball', 'cloth', OR2, (0, 0, .0), sc=(.225, .15, .06)); k.add('ball', 'cloth', NAVY, (0, 0, -.05), sc=(.205, .145, .13))
k.add('ball', 'cloth', OR2, (0, -.1, .55), rot=(24, 0, 0), sc=(.17, .13, .09)); k.tube('cloth', OR2, [(.13*math.cos(a), -.02+.11*math.sin(a), .555-.02*math.sin(a)) for a in np.linspace(0, 2*math.pi, 19)], .034, caps=False)
k.box('cloth', OR2, (0, .15, .13), (.26, .05, .13), b=.03, seg=2, sub=1)
for s in (-1, 1): k.tube('shiny', WH, [(s*.05, .125, .5), (s*.055, .155, .42), (s*.05, .162, .33)], .008, 6); k.tube('cloth', NAVY, [(s*.13, -.12, .53), (s*.155, .02, .575), (s*.15, .13, .48), (s*.155, .15, .3), (s*.17, .08, .14), (s*.16, -.1, .1)], .026, 8)
k.add('box', 'cloth', NAVY, (0, -.245, .31), mods=(('bev', .08, 3), ('sub', 1)), s=(.36, .2, .44)); k.add('box', 'cloth', '#26346b', (0, -.345, .22), mods=(('bev', .05, 3), ('sub', 1)), s=(.27, .08, .2))
k.tube('shiny', '#ffc62e', [(-.12, -.392, .285), (0, -.396, .29), (.12, -.392, .285)], .008, 6); k.tube('cloth', NAVY, [(-.05, -.25, .53), (-.04, -.26, .58), (.04, -.26, .58), (.05, -.25, .53)], .014, 8)
k.box('glowy', '#39e6ff', (0, -.352, .43), (.2, .012, .022), b=.006)
done(k, 'torso', .25)
k = Kit()  # الراس: الأصل عند الرقبة
k.add('ball', 'skin', SK, (0, 0, .02), sc=(.07, .07, .1))
def head(x, y, z): return (x*(1-.10*max(0, -z)), y*(1+.05*z)+(.05 if z < -.4 and y > 0 else 0), z)
k.add('ball', 'skin', SK, (0, .015, .235), sc=(.185, .195, .205), fn=head, u=32, v=20)
for s in (-1, 1):
    k.add('ball', 'skin', SK2, (s*.185, .0, .215), sc=(.028, .045, .06), rot=(0, 0, s*18)); k.add('ball', 'shiny', WH, (s*.073, .168, .25), sc=(.047, .032, .058)); k.add('ball', 'shiny', '#3a1d0d', (s*.068, .193, .248), sc=(.026, .014, .034)); k.add('ball', 'shiny', WH, (s*.06, .206, .262), sc=(.009, .005, .01))
    k.tube('skin', HAIR, [(s*.12, .172, .325), (s*.075, .196, .342), (s*.03, .2, .33)], [.009, .014, .011], 8)
k.add('ball', 'skin', SK2, (0, .212, .2), sc=(.026, .026, .024)); k.tube('skin', '#6d2a20', [(-.065, .188, .15), (-.03, .2, .132), (.03, .2, .132), (.065, .188, .15)], [.006, .012, .012, .006], 8); k.add('ball', 'shiny', WH, (0, .196, .143), sc=(.038, .012, .009))
k.add('ball', 'skin', HAIR, (0, -.03, .235), sc=(.196, .19, .19), fn=lambda x, y, z: (x, min(y, .35), z), rough=.05, rs=5)
k.add('ball', 'cloth', NAVY, (0, -.005, .285), sc=(.202, .206, .165), fn=lambda x, y, z: (x, y, max(z, -.02)), u=32, v=20); k.add('ball', 'cloth', '#ffc62e', (0, 0, .452), sc=(.02, .02, .012))
k.add('cyl', 'cloth', '#ffc62e', (0, -.225, .275), rot=(-16, 0, 0), sc=(.13, .115, 1), mods=(('bev', .008, 2),), n=28, h=.02)   # كاب بالمقلوب
k.tube('shiny', '#22232e', [(.2*math.cos(a), .0, .235+.23*math.sin(a)) for a in np.linspace(.05, math.pi-.05, 17)], .014, 8)
for s in (-1, 1): k.add('cyl', 'shiny', '#e8322f', (s*.208, 0, .225), rot=(0, 90, 0), mods=(('bev', .016, 3),), n=24, a=.062, b=.062, h=.05); k.add('cyl', 'glowy', '#39e6ff', (s*.236, 0, .225), rot=(0, 90, 0), n=20, a=.026, b=.026, h=.008)
done(k, 'head', .2)
k = Kit(); k.add('ball', 'skin', SK, (0, .0, -.055), sc=(.034, .05, .062)); k.add('ball', 'skin', SK, (.0, .02, -.1), sc=(.032, .045, .035)); k.add('ball', 'skin', SK2, (.028, .035, -.045), sc=(.016, .02, .035), rot=(20, 0, 0)); k.add('cyl', 'cloth', OR2, (0, 0, .0), mods=(('bev', .012, 2), ('sub', 1)), n=16, a=.05, b=.05, h=.05); done(k, 'hand', .15)
k = Kit()  # حذاء: الأصل عند الكاحل، النعل عند -.085
sh = lambda x, y, z: (x*(1+.18*math.sin((y+.1)*5)), y, z-(max(0, y-.05)*.42 if z > 0 else 0))
k.add('box', 'cloth', '#e8322f', (0, .045, -.03), mods=(('bev', .04, 3), ('sub', 2)), fn=sh, s=(.115, .27, .11)); k.add('box', 'shiny', WH, (0, .047, -.073), mods=(('bev', .014, 2), ('sub', 1)), fn=lambda x, y, z: (x*(1+.18*math.sin((y+.1)*5)), y, z), s=(.128, .295, .034)); k.tube('cloth', WH, [(.052*math.cos(a), .052*math.sin(a), .035) for a in np.linspace(0, 2*math.pi, 15)], .016, 8, caps=False)
for i in range(3): k.tube('shiny', WH, [(-.035, .05+i*.028, .028-i*.012), (0, .053+i*.028, .036-i*.012), (.035, .05+i*.028, .028-i*.012)], .006, 6)
k.box('glowy', '#39e6ff', (0, -.1, -.055), (.06, .012, .02), b=.004); done(k, 'shoe', .15)

# ================= الغراب العملاق (الأمام = +Y) =================
P1, P2, P3 = '#241c4a', '#15102f', '#3b2f78'
k = Kit(); k.add('ball', 'crow', P2, (0, 0, 0), sc=(.62, .95, .6), u=36, v=22, fn=lambda x, y, z: (x*(1-.35*max(0, -y)), y, z*(1-.4*max(0, -y))+.18*max(0, y)**2)); k.add('ball', 'crow', '#d6223f', (0, .32, .5), sc=(.44, .42, .2), rot=(-28, 0, 0)); k.add('ball', 'gold', '#ffc62e', (0, .8, .1), sc=(.1, .05, .1))
for s in (-1, 1):
    k.tube('shiny', '#f0a21e', [(s*.24, -.15, -.45), (s*.27, -.28, -.78), (s*.27, -.2, -1.02)], [.1, .06, .05], 10)
    for a in (-32, 0, 32, 180): k.tube('shiny', '#f0a21e', [(s*.27, -.2, -1.02), (s*.27+.17*math.sin(R(a)), -.2+.17*math.cos(R(a)), -1.05), (s*.27+.27*math.sin(R(a)), -.2+.27*math.cos(R(a)), -1.16)], [.05, .042, .006], 8)
done(k, 'crow_body', .6)
k = Kit(); k.add('ball', 'crow', P1, (0, .06, .16), sc=(.44, .46, .43), u=32, v=20)
k.add('ball', 'shiny', '#f0a21e', (0, .6, .13), sc=(.17, .42, .13), fn=lambda x, y, z: (x*(1-.62*max(0, y)), y, (z if z > -.1 else -.1)*(1-.5*max(0, y))-.36*max(0, y)**2), u=24, v=16)
for s in (-1, 1): k.add('ball', 'shiny', WH, (s*.2, .38, .27), sc=(.155, .11, .165)); k.add('ball', 'glowy', '#ff2438', (s*.185, .472, .262), sc=(.068, .03, .08)); k.add('ball', 'shiny', BK, (s*.18, .496, .26), sc=(.026, .014, .046)); k.box('crow', P2, (s*.2, .45, .415), (.33, .13, .085), rot=(-12, s*24, s*-10), b=.035, sub=1)
k.tube('gold', '#ffc62e', [(.2+.18*math.cos(a), .505, .262+.19*math.sin(a)) for a in np.linspace(0, 2*math.pi, 29)], .019, 8, caps=False); k.tube('gold', '#ffc62e', [(.375, .49, .2), (.42, .4, -.05), (.36, .3, -.3)], .009, 6)
for i, (a, l) in enumerate(((-26, .34), (0, .44), (24, .36))): k.add('ball', 'crow', P3, (.13*math.sin(R(a)), -.05-.02*i, .56+.02*i), rot=(-24, a, 0), sc=(.055, .05, l*.62))
done(k, 'crow_head', .5)
k = Kit(); k.add('ball', 'shiny', '#d98512', (0, .27, -.03), sc=(.13, .32, .055), fn=lambda x, y, z: (x*(1-.55*max(0, y)), y, min(z, .25))); k.add('ball', 'crow', '#7a1026', (0, .24, -.005), sc=(.085, .24, .03)); done(k, 'crow_jaw', .3)

# ================= بوابة السؤال: ثلاث أقواس =================
k = Kit()
arch = lambda w, h, r=.0: [(-w, 0, 0), (-w, 0, h*.4), (-w, 0, h*.75)]+[(-w*math.cos(a), 0, h*.75+h*.36*math.sin(a)) for a in np.linspace(.25, math.pi-.25, 11)]+[(w, 0, h*.75), (w, 0, h*.4), (w, 0, 0)]
for x in (-3.75, -1.25, 1.25, 3.75):
    k.box('metal', '#6d7690', (x, 0, 2.1), (.34, .75, 4.2), b=.07, sub=1); k.box('metal', '#2b3046', (x, 0, .28), (.62, 1.1, .56), b=.09, sub=1); k.box('gold', '#ffc62e', (x, 0, 4.22), (.5, .9, .16), b=.05, sub=1)
    for z in (1.2, 2.2, 3.2): k.box('shiny', '#22263a', (x, .37, z), (.18, .08, .5), b=.03); k.box('shiny', '#22263a', (x, -.37, z), (.18, .08, .5), b=.03)
k.box('metal', '#4d5570', (0, 0, 4.75), (8.4, .7, .7), b=.12, sub=1); k.box('gold', '#ffc62e', (0, 0, 5.16), (8.6, .5, .1), b=.04, sub=1)
for x in np.linspace(-3.9, 3.9, 14): k.add('ball', 'gold', '#ffc62e', (x, -.36, 4.75), sc=.06, u=10, v=6)
for s in (-1, 1): k.add('ball', 'gold', '#ffc62e', (s*4.15, 0, 5.45), sc=(.3, .3, .3)); k.add('cyl', 'gold', '#ffc62e', (s*4.15, 0, 5.85), n=12, a=.09, b=.01, h=.5)
done(k, 'gate', 1.2)
k = Kit(); k.tube('ring', WH, arch(1.0, 3.55), .055, 10); done(k, 'gate_ring', .3, .1)

# ================= العملات والقدرات =================
k = Kit(); k.add('cyl', 'gold', '#ffc62e', rot=(90, 0, 0), mods=(('bev', .035, 3),), n=36, a=.3, b=.3, h=.09)
for s in (-1, 1): k.tube('gold', '#ffdf7a', [(.225*math.cos(a), s*.05, .225*math.sin(a)) for a in np.linspace(0, 2*math.pi, 25)], .02, 6, caps=False); k.add('box', 'gold', '#ffe28a', (0, s*.052, 0), rot=(0, 45, 0), mods=(('bev', .015, 2),), s=(.16, .03, .16))
done(k, 'coin', .1, .5, 2)
k = Kit(); k.tube('shiny', '#e8213a', [(-.2, 0, .02), (-.2, 0, -.06)]+[(-.2*math.cos(a), 0, -.1-.22*math.sin(a)) for a in np.linspace(0, math.pi, 13)]+[(.2, 0, -.06), (.2, 0, .02)], .085, 16)
for s in (-1, 1): k.add('cyl', 'metal', '#e9eef8', (s*.2, 0, .1), mods=(('bev', .015, 2),), n=20, a=.09, b=.09, h=.17); k.add('ball', 'glowy', '#39e6ff', (s*.2, 0, .24), sc=.05)
done(k, 'magnet', .2)
k = Kit()
for s in (-1, 1):
    k.add('box', 'shiny', '#e8322f', (s*.14, .03, .0), mods=(('bev', .045, 3), ('sub', 2)), fn=sh, s=(.16, .38, .17)); k.add('box', 'shiny', WH, (s*.14, .03, -.085), mods=(('bev', .02, 2), ('sub', 1)), s=(.18, .4, .05)); k.add('cyl', 'metal', '#dfe6f5', (s*.14, -.19, -.02), rot=(70, 0, 0), n=18, a=.075, b=.05, h=.16); k.add('ball', 'glowy', '#ff9a2e', (s*.14, -.28, -.05), sc=(.055, .1, .055))
    for i in range(3): k.add('ball', 'shiny', WH, (s*.25, -.05-.05*i, .04+.05*i), rot=(35, 0, s*-12), sc=(.012, .13-.02*i, .04))
done(k, 'jet', .2)
k = Kit(); k.add('box', 'glass', '#7dff8a', mods=(('bev', .06, 3),), s=(.42, .42, .42)); k.add('ico', 'glowy', '#7dff8a', sc=.13, n=2); done(k, 'shield', .2, .2)

# ================= العوائق: low قفز، high انزلاق، block تفادي (طوله ١٠م وفوقه تركض)، ramp =================
def low_eng(k):
    k.add('box', 'wall', WH, (0, 0, .45), mods=(('bev', .06, 2), ('sub', 1)), fn=lambda x, y, z: (x, y*(1.0 if z < -.12 else .48), z), s=(2.1, .62, .9))
    for i in range(4): k.box('shiny', '#e8322f', (-.78+i*.52, 0, .62), (.24, .345, .3), rot=(0, 24, 0), b=.03)
    for s in (-1, 1): k.add('ball', 'glowy', '#ffb020', (s*.85, 0, .98), sc=.09)
def low_geo(k):
    for i, (x, s) in enumerate(((-.72, .52), (.02, .6), (.74, .5))): k.add('ico', 'rock', ('#8a6a58', '#6f5348', '#94705a')[i], (x, .05*i, s*.55), sc=(s*1.0, s*.8, s*.86), rough=.34, rs=1.3, seed=i+2, n=3, smooth=False, rot=(0, 0, i*50))
    for i, (x, h, a) in enumerate(((-.35, .5, -14), (.36, .62, 10), (.52, .4, 26))): k.add('cyl', 'crystal', '#ff7a2e', (x, -.18, .45), rot=(0, a, 0), n=6, a=.13, b=.03, h=h+.35, smooth=False)
def low_bio(k):
    k.tube('bark', '#8a5a34', [(-1.12, 0, .42), (-.5, .03, .45), (.1, -.02, .43), (1.12, .02, .44)], [.43, .4, .38, .42], 18); k.add('ball', 'leaf', '#69c23c', (-.2, 0, .78), sc=(.62, .32, .12), rough=.3, rs=3)
    for s in (-1, 1): k.add('cyl', 'cloth', '#e8c48e', (s*1.12, 0, .43), rot=(0, 90, 0), n=18, a=.36, b=.36, h=.03)
    for i, (x, c) in enumerate(((.42, '#ff5a4d'), (.66, '#ffb02e'))): k.lathe('skin', '#fff2dd', [(.05, 0), (.04, .16)], (x, -.1, .8)); k.lathe('mush', c, [(.0, -.01), (.15, -.02), (.16, .03), (.1, .1), (.0, .13)], (x, -.1, .96))
def low_phys(k):
    for s in (-1, 1): k.box('metal', '#8f9bbd', (s*.98, 0, .5), (.2, .42, 1.0), b=.05, sub=1); k.box('metal', '#e0a21e', (s*.98, 0, .06), (.34, .6, .12), b=.03); k.add('ball', 'glowy', '#ff3b6b', (s*.98, 0, 1.03), sc=.09)
    for z in (.3, .58, .84): k.tube('laser', '#ff2f62', [(-.92, 0, z), (0, 0, z), (.92, 0, z)], .035, 8)
def post(k, mat, col, w=.16):
    for s in (-1, 1): k.box(mat, col, (s*1.12, 0, 1.25), (w, .3, 2.5), b=.04, sub=1)
def high_eng(k):
    post(k, 'metal', '#c9ced8'); k.box('shiny', '#1557a8', (0, 0, 2.0), (2.25, .16, 1.15), b=.06, sub=1); k.box('shiny', WH, (0, -.09, 2.0), (2.05, .02, .95), b=.03); k.box('shiny', '#1557a8', (0, -.1, 2.0), (1.95, .025, .85), b=.03)
    for i in range(6): k.box('shiny', '#ffc62e' if i % 2 else BK, (-.93+i*.37, -.01, 1.36), (.34, .2, .16), rot=(0, 0, 0), b=.02)
    k.add('cyl', 'shiny', WH, (0, -.115, 2.0), rot=(0, 90, 0), n=3, a=.05, b=.05, h=.7); [k.box('shiny', WH, (.28, -.115, 2.0+s*.1), (.36, .02, .08), rot=(0, s*40, 0), b=.01) for s in (-1, 1)]
def high_geo(k):
    for s in (-1, 1): k.add('ico', 'rock', '#7a5a4b', (s*1.13, 0, 1.1), sc=(.3, .42, 1.3), rough=.3, rs=1.6, seed=5+s, n=3, smooth=False)
    k.add('ico', 'rock', '#8c6a56', (0, 0, 2.15), sc=(1.35, .55, .5), rough=.28, rs=1.5, seed=9, n=4, smooth=False)
    for i in range(6): k.add('cyl', 'rock', '#6b4c40', (-.8+i*.32, .05*(i % 2), 1.62), rot=(180, 0, 0), n=7, a=.13, b=.01, h=.5+.14*(i % 3), smooth=False)
def high_bio(k):
    for j, y in enumerate((-.12, .1)): k.tube('bark', ('#7a4c2c', '#8f5f38')[j], [(-1.15, y, 0), (-1.2+j*.1, y, .9), (-.95, -y, 1.75), (-.3, y, 2.05-.2*j), (.35, -y, 1.95), (.95, y, 1.8), (1.18, -y, .9), (1.15, y, 0)], [.2, .16, .15, .14, .14, .15, .16, .2], 12)
    for i in range(9): x = -.95+i*.24; k.add('ball', 'leaf', ('#4da83a', '#7ccf45', '#2f8a3c')[i % 3], (x, .1*math.sin(i*2), 1.9+.1*math.sin(i*3)), sc=(.24, .3, .26), rough=.35, rs=2, seed=i)
    for i in range(5): x = -.8+i*.4; k.tube('leaf', '#3f8f35', [(x, 0, 1.8), (x+.03, .04, 1.55), (x-.02, 0, 1.36)], [.03, .025, .008], 6)
def high_phys(k):
    post(k, 'metal', '#8f9bbd', .22); k.box('metal', '#565f86', (0, 0, 2.55), (2.6, .5, .3), b=.07, sub=1)
    for z in (1.4, 1.7, 2.0, 2.28): k.tube('laser', '#ff2f62', [(-1.02, 0, z), (0, 0, z), (1.02, 0, z)], .035, 8)
    for s in (-1, 1): k.add('ball', 'glowy', '#ff3b6b', (s*1.12, 0, 2.8), sc=.1)
def block_eng(k):  # باص مدرسة
    Y = '#ffb000'; k.box('shiny', Y, (0, 5, 1.32), (2.1, 9.9, 1.95), b=.22, seg=4); k.box('shiny', BK, (0, 5, .42), (1.95, 9.6, .3), b=.05); k.box('shiny', WH, (0, 5, 2.32), (1.9, 9.6, .12), b=.05)
    for s in (-1, 1):
        for i in range(7): k.box('window', '#cfe6ff', (s*1.035, 1.5+i*1.12, 1.72), (.06, .92, .6), b=.05)
        k.box('shiny', BK, (s*1.045, 5, 1.12), (.03, 9.4, .07), b=0)
        for y in (1.6, 8.0): k.add('cyl', 'cloth', '#17171c', (s*.92, y, .4), rot=(0, 90, 0), mods=(('bev', .05, 3),), n=26, a=.42, b=.42, h=.3); k.add('cyl', 'metal', '#d5dae6', (s*1.08, y, .4), rot=(0, 90, 0), n=18, a=.2, b=.16, h=.06)
        k.add('ball', 'glowy', '#ff3b30', (s*.8, .04, 1.0), sc=(.12, .05, .12)); k.add('ball', 'glowy', '#ffb020', (s*.8, .04, 2.05), sc=(.09, .05, .09))
    k.box('window', '#cfe6ff', (0, .06, 1.75), (1.35, .06, .62), b=.05); k.box('metal', '#3a3d48', (0, -.02, .55), (2.0, .16, .22), b=.05, sub=1); k.box('shiny', BK, (0, .045, 1.18), (1.7, .04, .1), b=0)
def block_geo(k):  # عربات منجم محملة
    for c in range(3):
        y = 1.65+c*3.35; k.add('box', 'metal', '#7a4a34', (0, y, 1.22), mods=(('bev', .1, 3),), fn=lambda x, yy, z: (x*(1+.12*z), yy*(1+.04*z), z), s=(1.95, 3.0, 1.7)); k.box('metal', '#4d3a35', (0, y, 2.06), (2.16, 3.16, .16), b=.05); k.box('metal', '#4d3a35', (0, y, .5), (1.8, 3.1, .22), b=.05)
        for j in range(8): k.add('ico', 'rock' if j % 3 else 'crystal', '#8a6a58' if j % 3 else '#ff9a3c', (-.6+.4*(j % 4), y-.7+1.3*(j//4)+.1*(j % 2), 2.13), sc=.36, rough=.3, rs=1.7, seed=j+c, n=2, smooth=False)
        for s in (-1, 1):
            for w in (-.95, .95): k.add('cyl', 'metal', '#a7a3ad', (s*.82, y+w, .34), rot=(0, 90, 0), mods=(('bev', .03, 2),), n=20, a=.34, b=.34, h=.16)
            for q in (-1.1, 0, 1.1): k.box('metal', '#4d3a35', (s*1.0, y+q, 1.25), (.09, .16, 1.6), rot=(0, s*3.5, 0), b=.02)
    k.box('gold', '#ffc62e', (0, .1, 1.3), (.7, .06, .5), b=.05)
def block_bio(k):  # جذع ضخم مغطى طحلب
    k.tube('bark', '#7d5230', [(0, y, 1.12+.04*math.sin(y)) for y in np.linspace(0, 10, 15)], [1.1+.05*math.sin(y*2.3) for y in np.linspace(0, 10, 15)], 26); k.add('cyl', 'cloth', '#e6bf86', (0, -.02, 1.12), rot=(90, 0, 0), n=30, a=.98, b=.98, h=.06)
    for r in (.25, .5, .75): k.tube('cloth', '#b98a52', [(r*math.cos(a), -.055, 1.12+r*math.sin(a)) for a in np.linspace(0, 2*math.pi, 25)], .018, 5, caps=False)
    k.add('box', 'leaf', '#5fb53a', (0, 5, 2.16), mods=(('bev', .12, 2), ('sub', 1)), rough=.03, rs=2, s=(1.7, 9.7, .26))
    for i in range(12): k.add('ball', 'leaf', ('#4da83a', '#7ccf45')[i % 2], ((-1) ** i*.92, .5+i*.8, 1.6+.2*math.sin(i*4)), sc=(.3, .45, .3), rough=.3, rs=2, seed=i)
    for i in range(4): s = (-1) ** i; k.lathe('mush', '#ff5a4d', [(0, -.04), (.26, -.05), (.28, .03), (.17, .15), (0, .2)], (s*1.12, 1.2+i*2.3, 1.0), rot=(0, s*62, 0))
def block_phys(k):  # حاوية شحن فضائية
    k.box('metal', '#e5702e', (0, 5, 1.2), (2.08, 9.9, 2.06), b=.08, seg=2); k.box('metal', '#39405e', (0, 5, .16), (2.2, 10, .3), b=.06); k.box('metal', '#39405e', (0, 5, 2.27), (2.2, 10, .14), b=.05)
    for s in (-1, 1):
        for i in range(16): k.box('metal', '#c95a1e', (s*1.06, .55+i*.6, 1.2), (.09, .26, 1.75), b=.03)
        for y in (.08, 9.92): k.box('metal', '#39405e', (s*1.02, y, 1.2), (.2, .2, 2.2), b=.04)
        k.box('glowy', '#39e6ff', (s*1.11, 5, .34), (.03, 9.4, .06), b=0); k.tube('metal', '#c9d2ea', [(s*.35, -.08, .4), (s*.35, -.1, 1.2), (s*.35, -.08, 2.05)], .035, 8)
    k.box('shiny', WH, (0, -.0, 1.35), (.5, .04, .5), rot=(0, 45, 0), b=.02); k.add('ico', 'glowy', '#ff3b6b', (0, -.03, 1.35), sc=(.1, .04, .1), n=2)
COL = {'eng': ('metal', '#9aa3b5', '#ffc62e'), 'geo': ('rock', '#8a6a58', '#ff7a2e'), 'bio': ('bark', '#9a6a3e', '#7ccf45'), 'phys': ('metal', '#6d78a5', '#39e6ff')}
for t in ('eng', 'geo', 'bio', 'phys'):
    for n in ('low', 'high', 'block'): k = Kit(); globals()[f'{n}_{t}'](k); done(k, f'{n}_{t}', .7, .85, .4)
    m, c, g = COL[t]; k = Kit(); L = 5.; H = 2.36; k.raw([(-1.05, -L, 0), (1.05, -L, 0), (1.05, 0, 0), (-1.05, 0, 0), (-1.05, 0, H), (1.05, 0, H)], [(0, 1, 5, 4), (0, 4, 3), (1, 2, 5), (3, 4, 5, 2), (0, 3, 2, 1)], m, c, False)
    an = math.degrees(math.atan2(H, L))
    for i in range(3):
        for s in (-1, 1): k.box('glowy', g, (s*.3, -4+i*1.55, H*(1+i*1.55)/5+.02), (.72, .16, .05), rot=(an, 0, s*30), b=.02)
    for s in (-1, 1): k.box(m, '#444a5e' if m == 'metal' else c, (s*1.05, -L/2, H/2+.03), (.12, math.hypot(L, H), .16), rot=(an, 0, 0), b=.03)
    done(k, f'ramp_{t}', .7, .7, .4)
for o in obs: o.hide_render = False
export(obs, OUT)
