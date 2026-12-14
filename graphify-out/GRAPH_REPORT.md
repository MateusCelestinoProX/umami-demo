# Graph Report - umami-demo  (2026-12-14)

## Corpus Check
- 6 files · ~78,579 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2292 nodes · 5298 edges · 124 communities (59 shown, 55 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 335 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b26c65fd`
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
- W
- it
- .z
- ke
- tn
- Ce
- V
- .intersectMeshes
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
- copy
- update
- .invert
- Xe
- i
- se
- yc
- Ne
- xc
- eh
- Kn
- ps
- pt
- parseObject
- jc
- tn
- ol
- ml
- yt
- .dispatchEvent
- bt
- ws
- jt
- Hi
- bl
- mr
- e
- .toJSON
- re
- nl
- .update
- us
- ls
- .applyMatrix4
- ya
- Wn
- parse
- ds
- yo
- la
- en
- nc
- Na
- zl
- wo
- .distanceTo
- ._update
- .x
- es
- fo
- gr
- q
- gt
- _s
- as
- .removeEventListener
- Tt
- ec
- yi
- fl
- qc
- Rl
- ct
- qh
- .setHSL
- ia
- Al
- dl
- el
- bind
- ic
- .makeRotationFromQuaternion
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
- on
- pn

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

## Communities (124 total, 55 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (61): gt, buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity() (+53 more)

### Community 1 - "_"
Cohesion: 0.03
Nodes (48): _, ae(), at, bs(), bt(), ct(), dt, Ei (+40 more)

### Community 2 - "K"
Cohesion: 0.13
Nodes (5): br, K, kr, nr, zr

### Community 3 - "U"
Cohesion: 0.05
Nodes (15): ai(), ci(), di(), gi(), hi(), ii(), li(), mi() (+7 more)

### Community 4 - "ar"
Cohesion: 0.13
Nodes (4): ar, dr(), pr(), _r

### Community 5 - "three.min.js"
Cohesion: 0.04
Nodes (19): bi(), bs, $c(), fi(), Ga, hr(), intersectObject(), intersectObjects() (+11 more)

### Community 6 - "UmamiDemoApp"
Cohesion: 0.09
Nodes (3): MOCK_WEBSITES, SHADER_PRESETS, UmamiDemoApp

### Community 8 - "W"
Cohesion: 0.05
Nodes (20): be(), bi(), fi(), _i(), nn(), on, pn, pt (+12 more)

### Community 9 - "it"
Cohesion: 0.16
Nodes (3): Ds(), it, St

### Community 10 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 11 - "ke"
Cohesion: 0.11
Nodes (7): er, v(), ke, tr, R(), ue(), we()

### Community 12 - "tn"
Cohesion: 0.15
Nodes (6): fr(), A(), E(), m(), ns(), tn

### Community 13 - "Ce"
Cohesion: 0.07
Nodes (6): Ee(), Te(), xe(), Ce, sh, Wl

### Community 14 - "V"
Cohesion: 0.08
Nodes (4): De(), ji(), qi(), V

### Community 15 - ".intersectMeshes"
Cohesion: 0.15
Nodes (3): cr, Fs(), ki()

### Community 17 - ".copy"
Cohesion: 0.07
Nodes (15): he(), Ie(), Lt, Ne(), or, Ot, sr(), C() (+7 more)

### Community 19 - "At"
Cohesion: 0.06
Nodes (4): me(), pe, At, fe

### Community 22 - "Umami Analytics // Portfolio Demo Edition"
Cohesion: 0.22
Nodes (8): 🏗️ Arquitetura do Sistema, 👤 Autor & Engenharia, ☁️ Deploy Imediato na Vercel, 🌟 Destaques do Projeto, 🚀 Enterprise Web Telemetry, Privacy-First Architecture & Liquid Glass Experience, 🚀 Execução Local Rápida, 🕹️ Funcionalidades Demonstradas, Umami Analytics // Portfolio Demo Edition

### Community 23 - "en"
Cohesion: 0.11
Nodes (6): ca, co(), Da, v(), en, mn

### Community 24 - "sn"
Cohesion: 0.05
Nodes (9): an, cn, dn, fn, hn, ln, sn, un (+1 more)

### Community 25 - ".multiplyScalar"
Cohesion: 0.10
Nodes (4): S(), ht(), setDirection(), setFromCamera()

### Community 26 - "vercel.json"
Cohesion: 0.33
Nodes (5): cleanUrls, headers, rewrites, $schema, trailingSlash

### Community 27 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 28 - "constructor"
Cohesion: 0.18
Nodes (23): constructor(), d(), u(), y(), t(), gi(), l(), o() (+15 more)

### Community 29 - "copy"
Cohesion: 0.09
Nodes (4): Aa, clone(), copy(), sc

### Community 30 - "update"
Cohesion: 0.09
Nodes (17): ci, v(), mi(), m(), y(), oi(), r(), pi() (+9 more)

### Community 31 - ".invert"
Cohesion: 0.11
Nodes (6): _e(), qn, _sceneToCubeUV(), updateMatrixWorld(), b(), b()

### Community 32 - "Xe"
Cohesion: 0.10
Nodes (16): ao(), cs, Do, eo(), go, ho(), io(), ja() (+8 more)

### Community 33 - "i"
Cohesion: 0.12
Nodes (9): ze, br(), i(), je, jn(), i(), n(), Xn() (+1 more)

### Community 39 - "Kn"
Cohesion: 0.11
Nodes (4): fs, Jl, Kn, vl()

### Community 40 - "ps"
Cohesion: 0.19
Nodes (20): G(), k(), V(), s(), F(), G(), H(), O() (+12 more)

### Community 42 - "parseObject"
Cohesion: 0.10
Nodes (7): fa, $l, parseObject(), Rs, ta, tc, Vs

### Community 45 - "ol"
Cohesion: 0.11
Nodes (8): hl, ol, parseImages(), setTexturePath(), sl, uc, ul, vc

### Community 48 - ".dispatchEvent"
Cohesion: 0.12
Nodes (5): Re(), gs, ts(), v(), ys

### Community 49 - "bt"
Cohesion: 0.12
Nodes (7): bt, ei, ii, li(), parseTextures(), Ra, rt

### Community 50 - "ws"
Cohesion: 0.17
Nodes (13): A(), C(), f(), mt(), _t, ws(), At(), Ct() (+5 more)

### Community 52 - "Hi"
Cohesion: 0.11
Nodes (15): Vr(), er(), Hi(), ji(), Jr(), ki(), kr(), nr() (+7 more)

### Community 54 - "mr"
Cohesion: 0.14
Nodes (4): kt(), mr, Ut(), yr

### Community 55 - "e"
Cohesion: 0.29
Nodes (5): cl, load(), or(), e(), o()

### Community 56 - ".toJSON"
Cohesion: 0.13
Nodes (3): ac, r(), pl

### Community 59 - ".update"
Cohesion: 0.17
Nodes (3): cs, is, rr

### Community 61 - "us"
Cohesion: 0.16
Nodes (5): hs, kl, Ql, us(), w()

### Community 64 - "ya"
Cohesion: 0.15
Nodes (7): Ah, fh, hh, lo(), Mh, uo(), ya

### Community 65 - "Wn"
Cohesion: 0.21
Nodes (13): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), fromCubemap(), fromEquirectangular(), fromScene(), _fromTexture() (+5 more)

### Community 66 - "parse"
Cohesion: 0.16
Nodes (7): bindSkeletons(), oc, parse(), parseAnimations(), parseGeometries(), parseSkeletons(), pc

### Community 67 - "ds"
Cohesion: 0.15
Nodes (4): ds(), F(), z(), ge

### Community 72 - "Na"
Cohesion: 0.18
Nodes (5): Ba, Ko, Na, _o, to()

### Community 73 - "zl"
Cohesion: 0.22
Nodes (3): n(), parseShapes(), zl

### Community 74 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 79 - "fo"
Cohesion: 0.24
Nodes (4): fo(), mo(), l(), po

### Community 82 - "gt"
Cohesion: 0.31
Nodes (9): j(), L(), tt(), K(), Q(), Y(), gt(), _t() (+1 more)

### Community 83 - "_s"
Cohesion: 0.25
Nodes (3): Ys(), _s(), n()

### Community 84 - "as"
Cohesion: 0.22
Nodes (3): as(), is(), os()

### Community 85 - ".removeEventListener"
Cohesion: 0.28
Nodes (6): s(), gn(), i(), a(), o(), i()

### Community 86 - "Tt"
Cohesion: 0.22
Nodes (3): dispose(), U(), Tt

### Community 88 - "yi"
Cohesion: 0.25
Nodes (5): Et, ni, Tt(), yi(), Zh()

### Community 94 - "qh"
Cohesion: 0.33
Nodes (7): compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), $h(), Kh(), qh(), tu()

### Community 95 - ".setHSL"
Cohesion: 0.33
Nodes (3): dt(), Qe(), ut()

### Community 103 - "bind"
Cohesion: 0.50
Nodes (3): bind(), getValue(), setValue()

## Knowledge Gaps
- **44 isolated node(s):** `SHADER_PRESETS`, `MOCK_WEBSITES`, `fe`, `Ei`, `J` (+39 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 657 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **55 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `K`, `U`, `ar`, `ks`, `W`, `it`, `.z`, `ke`, `tn`, `Ce`, `V`, `.intersectMeshes`, `le`, `.copy`, `At`, `.invert`, `i`, `.dispatchEvent`, `Hi`, `mr`, `.update`, `.applyMatrix4`, `en`, `.x`, `gr`, `q`, `_s`, `.makeRotationFromQuaternion`?**
  _High betweenness centrality (0.362) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `ke`, `Ce`, `Lt`, `vt`, `St`, `en`, `.multiplyScalar`, `constructor`, `copy`, `update`, `.invert`, `se`, `Ne`, `ps`, `tn`, `.dispatchEvent`, `bt`, `.applyMatrix4`, `parse`, `ds`, `yo`, `.distanceTo`, `._update`, `gt`, `.removeEventListener`, `Tt`, `yi`, `ct`, `ia`, `_a`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Why does `R()` connect `ke` to `_`, `ws`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `SHADER_PRESETS`, `MOCK_WEBSITES`, `fe` to the rest of the system?**
  _44 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06167527251864601 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.0345679012345679 - nodes in this community are weakly interconnected._