"""عدة النمذجة: أشكال أولية + Bevel + Subdivision Surface، تتجمع بمجسم واحد بألوان رؤوس ومساقط UV."""
import bpy, bmesh, math, numpy as np
from mathutils import Matrix, Euler, Vector, noise
R = math.radians
_cache = {}

def hexc(h):
    """لون sRGB ← خطي"""
    if not isinstance(h, str): return tuple(h)
    v = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]; return tuple(c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4 for c in v)

def _eval(bm, mods):
    me = bpy.data.meshes.new('t'); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(ob)
    for m in mods:
        if m[0] == 'bev': k = ob.modifiers.new('b', 'BEVEL'); k.width = m[1]; k.segments = m[2] if len(m) > 2 else 2; k.limit_method = 'ANGLE'; k.angle_limit = R(35)
        elif m[0] == 'sub': k = ob.modifiers.new('s', 'SUBSURF'); k.levels = k.render_levels = m[1]
        elif m[0] == 'tri': ob.modifiers.new('t', 'TRIANGULATE')
        elif m[0] == 'dec': k = ob.modifiers.new('d', 'DECIMATE'); k.ratio = m[1]
        elif m[0] == 'remesh': k = ob.modifiers.new('r', 'REMESH'); k.mode = 'VOXEL'; k.voxel_size = m[1]
    e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); q = e.to_mesh()
    V = np.empty(len(q.vertices)*3); q.vertices.foreach_get('co', V); F = [tuple(p.vertices) for p in q.polygons]; e.to_mesh_clear(); bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
    return V.reshape(-1, 3), F

def shape(kind, mods=(), **k):
    key = (kind, tuple(mods), tuple(sorted(k.items())))
    if key not in _cache:
        bm = bmesh.new()
        if kind == 'box': bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=k.get('s', (1, 1, 1)), verts=bm.verts)
        elif kind == 'ico': bmesh.ops.create_icosphere(bm, subdivisions=k.get('n', 2), radius=1)
        elif kind == 'ball': bmesh.ops.create_uvsphere(bm, u_segments=k.get('u', 24), v_segments=k.get('v', 14), radius=1)
        elif kind == 'cyl': bmesh.ops.create_cone(bm, cap_ends=True, segments=k.get('n', 20), radius1=k.get('a', 1), radius2=k.get('b', 1), depth=k.get('h', 1))
        elif kind == 'plane': bmesh.ops.create_grid(bm, x_segments=k.get('nx', 1), y_segments=k.get('ny', 1), size=.5)
        _cache[key] = _eval(bm, mods)
    return _cache[key]

class Kit:
    def __init__(self): self.V, self.F, self.M, self.C, self.S, self.n, self.mats = [], [], [], [], [], 0, []
    def raw(self, V, F, mat, col=(1, 1, 1), smooth=True, M=None, cols=None):
        V = np.asarray(V, float)
        if M is not None: A = np.array(M); V = V@A[:3, :3].T+A[:3, 3]; F = [f[::-1] for f in F] if np.linalg.det(A[:3, :3]) < 0 else F
        if mat not in self.mats: self.mats.append(mat)
        self.V.append(V); self.F += [tuple(i+self.n for i in f) for f in F]; self.M += [self.mats.index(mat)]*len(F); self.S += [smooth]*len(F)
        self.C.append(np.tile(hexc(col), (len(V), 1)) if cols is None else cols); self.n += len(V); return self
    def add(self, kind, mat, col=(1, 1, 1), loc=(0, 0, 0), rot=(0, 0, 0), sc=(1, 1, 1), mods=(), smooth=True, rough=0, rs=1., seed=0, fn=None, par=None, **k):
        V, F = shape(kind, mods, **k); V = V.copy()
        if fn: V = np.array([fn(*v) for v in V])
        if isinstance(sc, (int, float)): sc = (sc,)*3
        V = V*np.array(sc)
        if rough: V = np.array([Vector(v)*(1+rough*noise.fractal(Vector(v)*rs+Vector((seed*7.3, seed*1.7, seed*3.1)), .9, 2.1, 5)) for v in V])
        M = Matrix.Translation(loc) @ Euler([R(a) for a in rot]).to_matrix().to_4x4()
        return self.raw(V, F, mat, col, smooth, par @ M if par is not None else M)
    def box(self, mat, col, loc, size, rot=(0, 0, 0), b=.06, seg=2, sub=0, **k):
        return self.add('box', mat, col, loc, rot, s=tuple(size), mods=((('bev', b, seg),) if b else ())+((('sub', sub),) if sub else ()), smooth=bool(sub), **k)
    def tube(self, mat, col, pts, r, n=10, caps=True, par=None, close=False):
        P = [Vector(p) for p in pts]; rr = r if hasattr(r, '__len__') else [r]*len(P); V, F = [], []; up = Vector((.13, .21, .97)).normalized()
        for i, p in enumerate(P):
            t = (P[min(i+1, len(P)-1)]-P[max(i-1, 0)]).normalized(); a = t.cross(up); a = a.normalized() if a.length > 1e-4 else Vector((1, 0, 0)); b = t.cross(a); up = -b
            for j in range(n): g = 2*math.pi*j/n; V.append(p+(a*math.cos(g)+b*math.sin(g))*rr[i])
        for i in range(len(P)-1):
            for j in range(n): F.append((i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j))
        if caps: F += [tuple(range(n))[::-1], tuple(range((len(P)-1)*n, len(P)*n))]
        return self.raw(V, F, mat, col, True, par)
    def lathe(self, mat, col, prof, loc=(0, 0, 0), rot=(0, 0, 0), n=24, sc=(1, 1, 1), par=None):
        V = [(r*math.cos(2*math.pi*j/n), r*math.sin(2*math.pi*j/n), z) for r, z in prof for j in range(n)]; F = [(i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j) for i in range(len(prof)-1) for j in range(n)]
        M = Matrix.Translation(loc) @ Euler([R(a) for a in rot]).to_matrix().to_4x4() @ Matrix.Diagonal((*sc, 1)); return self.raw(V, F, mat, col, True, par @ M if par is not None else M)
    def build(self, name, uvs=.25):
        me = bpy.data.meshes.new(name); V = np.concatenate(self.V); me.from_pydata(V.tolist(), [], self.F); me.validate(); me.update()
        for m in self.mats: me.materials.append(bpy.data.materials.get(m) or bpy.data.materials.new(m))
        me.polygons.foreach_set('material_index', self.M[:len(me.polygons)]); me.polygons.foreach_set('use_smooth', self.S[:len(me.polygons)])
        ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set('color', np.column_stack([np.concatenate(self.C), np.ones(len(V))]).astype(np.float32).ravel())
        uv = me.uv_layers.new(name='UVMap'); nl = len(me.loops); vi = np.empty(nl, int); me.loops.foreach_get('vertex_index', vi); N = np.empty(len(me.polygons)*3); me.polygons.foreach_get('normal', N); N = np.abs(N.reshape(-1, 3)); tot = np.empty(len(me.polygons), int); me.polygons.foreach_get('loop_total', tot); ax = np.repeat(N.argmax(1), tot); P = V[vi]
        U = np.where(ax[:, None] == 0, P[:, [1, 2]], np.where(ax[:, None] == 1, P[:, [0, 2]], P[:, [0, 1]]))*uvs; uv.data.foreach_set('uv', U.astype(np.float32).ravel())
        ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); return ob

def reset(samples=64):
    bpy.ops.wm.read_factory_settings(use_empty=True); _cache.clear(); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = samples; s.cycles.max_bounces = 5; s.world = bpy.data.worlds.new('w'); s.world.use_nodes = True; return s
def only(ob):
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
def bake_ao(ob, dist=.6, k=.85):
    """تظليل محيطي مخبوز بـ Cycles بألوان الرؤوس"""
    s = bpy.context.scene; me = ob.data; a = me.color_attributes.new('AO', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = a; s.world.light_settings.distance = dist
    for m in me.materials: m.use_nodes = True
    only(ob); s.render.bake.target = 'VERTEX_COLORS'; bpy.ops.object.bake(type='AO')
    n = len(me.vertices)*4; x, y = np.empty(n, np.float32), np.empty(n, np.float32); me.color_attributes['AO'].data.foreach_get('color', x); c = me.color_attributes['Col']; c.data.foreach_get('color', y); x = x.reshape(-1, 4); y = y.reshape(-1, 4); y[:, :3] *= 1-k+k*x[:, :1]
    c.data.foreach_set('color', y.ravel()); me.color_attributes.remove(me.color_attributes['AO']); me.color_attributes.active_color = me.color_attributes['Col']; me.color_attributes.render_color_index = 0
def export(obs, path):
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_animations=False)
    print(path, sum(len(o.data.loop_triangles) or (o.data.calc_loop_triangles() or len(o.data.loop_triangles)) for o in obs), 'tris')
