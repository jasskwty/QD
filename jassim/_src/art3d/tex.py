"""خامات PBR متكررة (Albedo / Normal / ORM) مولدة رياضياً. ORM: R=AO, G=Roughness, B=Metalness.
الألوان محايدة عشان نصبغها بلون الخامة باللعبة."""
import sys, numpy as np
from PIL import Image
OUT = sys.argv[1]; N = 1024
yy, xx = np.mgrid[0:N, 0:N] / N

def perlin(f, seed):
    r = np.random.default_rng(seed); a = r.uniform(0, 2*np.pi, (f, f)); gx, gy = np.cos(a), np.sin(a)
    x, y = xx*f, yy*f; i, j = x.astype(int), y.astype(int); u, v = x-i, y-j
    s = lambda t: t*t*t*(t*(t*6-15)+10); g = lambda a, b, p, q: gx[b % f, a % f]*p + gy[b % f, a % f]*q
    A = g(i, j, u, v); B = g(i+1, j, u-1, v); C = g(i, j+1, u, v-1); D = g(i+1, j+1, u-1, v-1)
    U, V = s(u), s(v); return ((A+(B-A)*U) + ((C+(D-C)*U)-(A+(B-A)*U))*V) * 1.5
def fbm(f, seed, o=6, g=.5, ridge=False):
    t, a, w = 0, 1, 0
    for k in range(o):
        if f*2**k > N//3: break
        n = perlin(f*2**k, seed+k*17); t = t + a*((1-np.abs(n)*2) if ridge else n); w += a; a *= g
    return t/w
def worley(f, seed, wx=0, wy=0):
    r = np.random.default_rng(seed); px, py, pid = r.random((f, f)), r.random((f, f)), r.random((f, f))
    x, y = ((xx+wx) % 1)*f, ((yy+wy) % 1)*f; i, j = np.minimum(x.astype(int), f-1), np.minimum(y.astype(int), f-1)
    d1 = np.full_like(x, 9); d2 = d1.copy(); c = np.zeros_like(x)
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            I, J = (i+a) % f, (j+b) % f; d = np.hypot(i+a+px[J, I]-x, j+b+py[J, I]-y)
            m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); c = np.where(m, pid[J, I], c); d1 = np.where(m, d, d1)
    return d1, d2, c
nz = lambda h: (h-h.min())/(np.ptp(h)+1e-9)
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
def blur(h, r):
    k = np.fft.fftfreq(N)*N; g = np.exp(-(k**2)*(r/N)**2*2*np.pi**2); return np.real(np.fft.ifft2(np.fft.fft2(h)*g[:, None]*g[None, :]))
def save(name, h, alb, rough, metal=0, st=6., size=1024, em=None):
    h = h.astype(float); s = st*N/256
    dx = (np.roll(h, -1, 1)-np.roll(h, 1, 1))*s; dy = (np.roll(h, -1, 0)-np.roll(h, 1, 0))*s
    n = np.dstack([-dx, dy, np.ones_like(h)*2]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    ao = np.clip(1-(blur(h, 14)-h)*3.2-(blur(h, 4)-h)*2.4, .2, 1)
    if alb.ndim == 2: alb = np.dstack([alb]*3)
    def w(a, sfx, q): Image.fromarray((np.clip(a, 0, 1)*255+.5).astype(np.uint8)).resize((size, size), Image.LANCZOS).save(f'{OUT}/{name}_{sfx}.webp', quality=q, method=6)
    w(alb, 'c', 80); w(n*.5+.5, 'n', 84); w(np.dstack([ao, np.clip(rough, .04, 1), np.zeros_like(h)+metal]), 'r', 78)
    if em is not None: w(em, 'e', 80)

# صخر مشقق
wx, wy = fbm(4, 1)*.05, fbm(4, 9)*.05; d1, d2, c = worley(6, 3, wx, wy); e1, e2, ce = worley(17, 5, wx*.6, wy*.6)
crack = sm(0, .09, d2-d1); fine = sm(0, .12, e2-e1); h = nz(fbm(5, 21, 7, .55))*.55 + c*.22 + crack*.22 + fine*.08 + nz(fbm(9, 44, 6, .6, True))*.18
save('rock', h, .62+.3*nz(fbm(6, 71))*crack+.14*(c-.5)-.2*(1-crack)-.08*(1-fine), .78+.16*nz(fbm(12, 8))-.12*c, st=7)
# بازلت وحمم: الشقوق تتوهج
d1, d2, c = worley(5, 13, fbm(3, 2)*.09, fbm(3, 6)*.09); g = d2-d1; cr = sm(.02, .16, g)
h = cr*.6+nz(fbm(8, 31, 7, .58))*.35+c*.1; heat = np.exp(-(g/.05)**2)*sm(.38, .7, nz(fbm(3, 99, 3))); hot = nz(fbm(18, 5))*.5+.5
save('lava', h, (.42+.28*nz(fbm(9, 77)))*(.35+.65*cr), .62+.3*nz(fbm(10, 3)), st=8, em=np.dstack([heat*1.25, heat**1.7*.55*hot, heat**4*.12]))
# طحلب وتربة
b = nz(fbm(14, 61, 6, .7)); m = sm(.42, .6, nz(fbm(4, 62, 5))); tuft = nz(blur(np.random.default_rng(1).standard_normal((N, N)), 2.2)); h = b*.4+m*.3+tuft*.35*m
save('moss', h, np.dstack([.40+.22*(1-m)+.16*tuft*m, .50+.02*(1-m)+.30*tuft*m, .26+.10*(1-m)+.08*tuft])*(.75+.35*b)[..., None], .86+.1*b, st=6)
# لحاء
g = np.abs(((xx*9+fbm(3, 81)*.9+fbm(9, 83)*.25) % 1)-.5)*2; h = sm(.05, .75, g)*.7+nz(fbm(12, 85, 6, .6))*.35
save('bark', h, .40+.42*h, .86-.1*h, st=8, size=512)
# معدن: ألواح وبراغي وخدوش
px, py = (xx*4) % 1, (yy*4) % 1; edge = np.minimum(np.minimum(px, 1-px), np.minimum(py, 1-py)); seam = sm(.006, .022, edge)
bolt = np.zeros((N, N))
for a in (.09, .91):
    for bb in (.09, .91): bolt = np.maximum(bolt, 1-sm(.022, .03, np.hypot(px-a, py-bb)))
scr = nz(blur(np.random.default_rng(4).standard_normal((N, N)), .6)[:, :1]*np.ones((1, N))+fbm(20, 14)*1.2); wear = sm(.62, .95, nz(fbm(5, 15, 6, .62)))*.5
pid = np.random.default_rng(7).random((4, 4))[(yy*4).astype(int) % 4, (xx*4).astype(int) % 4]
save('metal', seam*.5+bolt*.35+nz(fbm(4, 18, 4))*.05+wear*.02, .60+.12*pid+.08*scr-.28*(1-seam)-.13*wear, .26+.16*scr+.32*wear+.1*pid, 1-.55*wear, st=4)
# رمل
rip = np.sin((yy*22+fbm(3, 91)*2.2+fbm(8, 95)*.4)*2*np.pi)*.5+.5; gr = nz(np.random.default_rng(2).standard_normal((N, N)))
h = rip*.5+blur(gr, 1.1)*1.6+nz(fbm(6, 92))*.3; save('sand', h, .74+.12*rip+.22*(gr-.5)+.06*nz(fbm(9, 93)), .86+.08*gr, st=4)
# جلد عضوي بمسامات
d1, d2, c = worley(34, 23, fbm(6, 25)*.02, fbm(6, 27)*.02); h = sm(0, .5, d2-d1)*.5+nz(fbm(7, 28, 6))*.35
save('skin', h, .84+.1*sm(0, .3, d2-d1)+.08*nz(fbm(6, 29)), .46+.24*nz(fbm(9, 24))+.1*(1-sm(0, .3, d2-d1)), st=2.6, size=512)
# أسفلت
ag=np.random.default_rng(12).standard_normal((N,N)); g1=nz(blur(ag,1.4)); g2=nz(blur(ag[::-1],3)); pat=nz(fbm(4,33,5)); ck=1-sm(0,.018,(lambda w:w[1]-w[0])(worley(3,35,fbm(6,36)*.05,fbm(6,37)*.05)))*1.
save('road', g1*.5+g2*.25-ck*.12, .60+.22*(g1-.5)+.12*(pat-.5)-.2*ck, .82-.42*sm(.56,.74,pat)+.1*(g1-.5), st=3)
# لياسة جدران
h=nz(fbm(16,63,6,.62)); save('wall', h*.5+nz(fbm(5,64))*.3, .84+.1*nz(fbm(5,65))-.07*sm(.6,.8,nz(fbm(9,66))), .82+.12*h, st=2.4, size=512)
# قماش
w1=np.sin(xx*2*np.pi*96)*np.sin(yy*2*np.pi*96); save('cloth', w1*.25+nz(fbm(5,67))*.35, .88+.08*w1, .88-.05*w1, st=2, size=512)
# موج البحر
h = nz(fbm(5, 51, 6, .55, True))*.6+nz(fbm(11, 55, 5))*.4; save('wave', h, h*0+1, h*0+.1, st=5, size=512)
import os; os.remove(f'{OUT}/wave_c.webp'); os.remove(f'{OUT}/wave_r.webp')
