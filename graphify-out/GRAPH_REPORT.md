# Graph Report - umami-demo  (2026-12-17)

## Corpus Check
- 6 files · ~78,917 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2295 nodes · 5307 edges · 123 communities (59 shown, 59 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 336 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d3327338`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- K
- U
- ar
- three.min.js
- UmamiDemoApp
- ks
- pt
- W
- .z
- ke
- tn
- Ce
- V
- .computeFrenetFrames
- le
- .copy
- Lt
- At
- vt
- St
- Umami Analytics // Portfolio Demo Edition
- en
- sn
- .multiplyScalar
- vercel.json
- Lc
- constructor
- .constructor
- .constructor
- copy
- no
- je
- se
- yc
- Ne
- xc
- eh
- .updateProjectionMatrix
- ps
- pt
- .raycast
- jc
- tn
- ol
- ml
- yt
- ts
- bt
- ws
- jt
- Hi
- bl
- be
- i
- .toJSON
- re
- nl
- .update
- us
- ls
- .applyMatrix4
- parseObject
- Wn
- .fromJSON
- ds
- yo
- .fromArray
- en
- nc
- Na
- zl
- wo
- .getCamera
- ._update
- .x
- ct
- fo
- gr
- q
- gt
- ei
- .updateWorldMatrix
- i
- rt
- ec
- pi
- fl
- qc
- rh
- Rl
- Kn
- qh
- .setHSL
- e
- Al
- dl
- mc
- el
- bind
- .addAttribute
- ac
- ic
- tc
- Do
- ms
- qo
- ss
- _a
- .copyLinearToSRGB
- .convertSRGBToLinear
- rc
- Yl
- Zc
- zo
- bo
- setFromCamera

## God Nodes (most connected - your core abstractions)
1. `_` - 208 edges
2. `Lt` - 135 edges
3. `copy()` - 128 edges
4. `vt` - 90 edges
5. `ws()` - 70 edges
6. `tn` - 65 edges
7. `St` - 60 edges
8. `Ce` - 59 edges
9. `sn` - 53 edges
10. `UmamiDemoApp` - 52 edges

## Surprising Connections (you probably didn't know these)
- `xi()` --indirect_call--> `f()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `ws()` --indirect_call--> `R()`  [INFERRED]
  js/vendor/three.min.js → js/ogl.js
- `ws()` --indirect_call--> `L()`  [INFERRED]
  js/vendor/three.min.js → js/ogl.js
- `et()` --indirect_call--> `S()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `et()` --indirect_call--> `Y()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js

## Import Cycles
- None detected.

## Communities (123 total, 59 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (63): buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), getShaderMinInterval(), handleStateChange(), hexToRgb(), hexToRgbArr(), initAcidSquares() (+55 more)

### Community 1 - "_"
Cohesion: 0.03
Nodes (49): _, ae(), at, bs(), bt(), ce(), ct(), dt (+41 more)

### Community 2 - "K"
Cohesion: 0.17
Nodes (4): br, K, kr, nr

### Community 3 - "U"
Cohesion: 0.05
Nodes (15): ai(), di(), fi(), gi(), hi(), ii(), li(), mi() (+7 more)

### Community 4 - "ar"
Cohesion: 0.09
Nodes (5): ar, kt(), mr, Ut(), yr

### Community 5 - "three.min.js"
Cohesion: 0.04
Nodes (20): bi(), br(), bs, $c(), fi(), Ga, hr(), intersectObject() (+12 more)

### Community 6 - "UmamiDemoApp"
Cohesion: 0.09
Nodes (3): MOCK_WEBSITES, SHADER_PRESETS, UmamiDemoApp

### Community 8 - "pt"
Cohesion: 0.09
Nodes (8): bi(), _i(), pn, pt, Si(), Ti(), vi(), gn()

### Community 9 - "W"
Cohesion: 0.13
Nodes (6): Ds(), it, on, or, un, W

### Community 10 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 11 - "ke"
Cohesion: 0.09
Nodes (13): er, fr(), A(), E(), m(), v(), ke, tr (+5 more)

### Community 12 - "tn"
Cohesion: 0.15
Nodes (3): cs, ns(), tn

### Community 13 - "Ce"
Cohesion: 0.07
Nodes (6): Ee(), Re(), Te(), Ce, sh, Wl

### Community 14 - "V"
Cohesion: 0.08
Nodes (4): De(), ji(), qi(), V

### Community 15 - ".computeFrenetFrames"
Cohesion: 0.12
Nodes (5): ci(), cr, dr(), ki(), pr()

### Community 17 - ".copy"
Cohesion: 0.08
Nodes (12): he(), Lt, Ot, sr(), C(), et(), N(), xs() (+4 more)

### Community 18 - "Lt"
Cohesion: 0.05
Nodes (3): jn(), Lt, p()

### Community 19 - "At"
Cohesion: 0.06
Nodes (4): me(), pe, At, fe

### Community 22 - "Umami Analytics // Portfolio Demo Edition"
Cohesion: 0.22
Nodes (8): 🏗️ Arquitetura do Sistema, 👤 Autor & Engenharia, ☁️ Deploy Imediato na Vercel, 🌟 Destaques do Projeto, 🚀 Enterprise Web Telemetry, Privacy-First Architecture & Liquid Glass Experience, 🚀 Execução Local Rápida, 🕹️ Funcionalidades Demonstradas, Umami Analytics // Portfolio Demo Edition

### Community 23 - "en"
Cohesion: 0.10
Nodes (8): ca, Da, v(), en, mn, i(), Xe(), yn()

### Community 24 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 26 - "vercel.json"
Cohesion: 0.33
Nodes (5): cleanUrls, headers, rewrites, $schema, trailingSlash

### Community 27 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 28 - "constructor"
Cohesion: 0.18
Nodes (17): constructor(), t(), l(), o(), ht(), ka(), c(), a() (+9 more)

### Community 29 - ".constructor"
Cohesion: 0.07
Nodes (4): Aa, clone(), sc, Tt

### Community 30 - ".constructor"
Cohesion: 0.11
Nodes (17): d(), u(), y(), gi(), gs, v(), mi(), g() (+9 more)

### Community 31 - "copy"
Cohesion: 0.13
Nodes (12): _e(), copy(), S(), V(), _s(), n(), _sceneToCubeUV(), update() (+4 more)

### Community 32 - "no"
Cohesion: 0.14
Nodes (12): ao(), eo(), ho(), io(), ja(), no(), oo(), ro() (+4 more)

### Community 34 - "se"
Cohesion: 0.06
Nodes (5): as(), ia, is(), os(), se

### Community 40 - "ps"
Cohesion: 0.22
Nodes (18): G(), k(), V(), s(), F(), G(), H(), O() (+10 more)

### Community 45 - "ol"
Cohesion: 0.15
Nodes (4): ol, setTexturePath(), uc, vc

### Community 47 - "yt"
Cohesion: 0.08
Nodes (3): vi(), h(), yt

### Community 49 - "bt"
Cohesion: 0.17
Nodes (4): bt, li(), Ra, Mt()

### Community 50 - "ws"
Cohesion: 0.18
Nodes (12): C(), f(), mt(), _t, ws(), At(), Ct(), Dt() (+4 more)

### Community 52 - "Hi"
Cohesion: 0.12
Nodes (14): Vr(), er(), Hi(), ji(), Jr(), ki(), kr(), nr() (+6 more)

### Community 54 - "be"
Cohesion: 0.11
Nodes (11): be(), gt, Ie(), Ne(), nn(), rn, l(), zr (+3 more)

### Community 55 - "i"
Cohesion: 0.36
Nodes (3): cl, i(), load()

### Community 59 - ".update"
Cohesion: 0.16
Nodes (3): Fs(), is, rr

### Community 61 - "us"
Cohesion: 0.11
Nodes (5): ai, cs, kl, Ql, us()

### Community 64 - "parseObject"
Cohesion: 0.09
Nodes (12): Ah, co(), fa, fh, hh, $l, lo(), Mh (+4 more)

### Community 65 - "Wn"
Cohesion: 0.21
Nodes (13): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), fromCubemap(), fromEquirectangular(), fromScene(), _fromTexture() (+5 more)

### Community 66 - ".fromJSON"
Cohesion: 0.13
Nodes (4): oc, parseGeometries(), parseShapes(), pl

### Community 67 - "ds"
Cohesion: 0.15
Nodes (4): ds(), F(), z(), ge

### Community 72 - "Na"
Cohesion: 0.18
Nodes (5): Ba, Ko, Na, _o, to()

### Community 73 - "zl"
Cohesion: 0.21
Nodes (3): n(), pc, zl

### Community 74 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 75 - ".getCamera"
Cohesion: 0.13
Nodes (3): hs, w(), xs

### Community 78 - "ct"
Cohesion: 0.15
Nodes (3): ct(), es(), ns()

### Community 79 - "fo"
Cohesion: 0.24
Nodes (4): fo(), mo(), l(), po

### Community 81 - "q"
Cohesion: 0.25
Nodes (3): p(), q, zi()

### Community 82 - "gt"
Cohesion: 0.31
Nodes (9): j(), L(), tt(), K(), Q(), Y(), gt(), _t() (+1 more)

### Community 83 - "ei"
Cohesion: 0.13
Nodes (8): ei, hl, ii, parseImages(), parseTextures(), sl, ul, o()

### Community 85 - "i"
Cohesion: 0.40
Nodes (4): s(), i(), a(), o()

### Community 86 - "rt"
Cohesion: 0.25
Nodes (5): dispose(), G(), U(), rt, i()

### Community 88 - "pi"
Cohesion: 0.11
Nodes (11): ci, Et, ni, pi(), p(), Si(), ti, Tt() (+3 more)

### Community 94 - "qh"
Cohesion: 0.33
Nodes (7): compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), $h(), Kh(), qh(), tu()

### Community 95 - ".setHSL"
Cohesion: 0.33
Nodes (3): dt(), Qe(), ut()

### Community 96 - "e"
Cohesion: 0.28
Nodes (7): bindSkeletons(), il(), or(), parse(), parseAnimations(), parseSkeletons(), e()

### Community 103 - "bind"
Cohesion: 0.50
Nodes (3): bind(), getValue(), setValue()

## Knowledge Gaps
- **45 isolated node(s):** `SHADER_PRESETS`, `MOCK_WEBSITES`, `fe`, `Ei`, `J` (+40 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 658 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **59 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `K`, `U`, `ar`, `ks`, `pt`, `W`, `.z`, `ke`, `tn`, `Ce`, `V`, `.computeFrenetFrames`, `le`, `.copy`, `At`, `copy`, `je`, `Hi`, `be`, `.update`, `.applyMatrix4`, `en`, `.x`, `gr`, `q`, `.updateWorldMatrix`, `ec`, `.addAttribute`?**
  _High betweenness centrality (0.362) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `ke`, `Ce`, `Lt`, `vt`, `St`, `en`, `.multiplyScalar`, `constructor`, `.constructor`, `copy`, `se`, `ps`, `tn`, `bt`, `us`, `.applyMatrix4`, `ds`, `yo`, `.fromArray`, `.getCamera`, `._update`, `gt`, `rt`, `pi`, `e`, `_a`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Why does `R()` connect `ke` to `_`, `ws`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `SHADER_PRESETS`, `MOCK_WEBSITES`, `fe` to the rest of the system?**
  _45 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06218487394957983 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.03449367088607595 - nodes in this community are weakly interconnected._