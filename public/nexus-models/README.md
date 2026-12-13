# GEOSTORE NEXUS — reviewed 3D assets

The built-in items are fictional procedural demo models, not scans or photographs of inventory. To replace them with a professionally authored model:

1. Export a **static GLB 2.0** file with one baked mesh and one identity-transform node in a single scene. Triangulate, apply transforms, include normals and UV0. Merge objects before export. Up to 16 triangle primitives/materials are supported. Use opaque materials.
2. Embed all buffers and base-color, normal, and metallic-roughness PNG/JPEG images. Maximum file 8 MiB, 180,000 expanded vertices, eight images, each image max 3 MiB and 2048×2048; cumulative decoded image budget 8,388,608 pixels. No external resources, animations, compression extensions, skinning, node transforms, transparency or extension-based materials. The renderer supports base color texture/factor, tangent-space normal texture/scale, metallic-roughness texture (G/B channels) and scalar factors, with GGX direct studio lights. It is not a full glTF renderer: no image-based lighting, transmission, emissive, occlusion or advanced extensions. Built-in demos use an original generated micro-surface map.
3. Verify asset license, exact product match, and visual quality. Add the reviewed binary under `public/nexus-models/` using a lowercase versioned filename e.g. `shoe-v1.glb`. Do not put credentials or customer data into assets.
4. After deployment, enter `/nexus-models/shoe-v1.glb` in the NEXUS piece editor, apply to the shared draft, verify preview, then publish through the existing storefront configuration. Blank restores procedural model. Missing, invalid, unsupported or failed GPU assets fall back safely.
5. For photography use the existing image field. Imported assets remain demo presentation until the independently verified catalogue link is configured.

## Included authored assets

- **Materials Variants Shoe**, © 2021 Shopify, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Original model and attribution](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe). Original Git blob: `696dee7a453ec86294ed11f3f516f9cce79bc99b`.
- The licensed binary is vendored in ten integrity-checked chunks in `assets/nexus-source/`. The offline build script creates the three GLBs below; these generated copies are not separately committed.
- GEOSTORE modifications: three independent material variants, stripped variant extension and uniform parent transforms (viewer normalizes dimensions), preserved 22,700-triangle mesh and original 2048×2048 base color + normal maps; roughness fixed at .72, metalness at zero, original ORM omitted to fit the two-map mobile memory budget.
- `shopify-sneaker-midnight-v1.glb`, `shopify-sneaker-beach-v1.glb`, `shopify-sneaker-street-v1.glb`.
- Three colorways of **one** authored sneaker mesh, not three unique shoe designs. They are demo visuals, not verified GEOSTORE inventory. No Shopify affiliation implied.
- Remaining demo pieces use procedural artwork until a reviewed matching asset is available.

## Sunglasses — Smoke

- Original: **Sunglasses Khronos**, Eric Chadwick / Darmstadt Graphics Group GmbH (2024), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Source and credits](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/SunglassesKhronos).
- Original source Git blob `c4e26fe077a52cb7be504f4f381074f46711d2b1`, vendored unchanged under `assets/nexus-source/` for reproducibility; original contains Khronos/3D Commerce logo texture, subject to [separate trademark terms](https://github.com/KhronosGroup/glTF-Sample-Assets/blob/main/LICENSES/LicenseRef-LegalMark-Khronos.txt).
- The public generated GLB preserves all 13,396 triangles, bakes the eight rigid part transforms, excludes all original logo textures and UVs, and replaces optical transmission/iridescence with opaque smoke-colored PBR materials compatible with the current renderer. No claim of optical realism or actual inventory; no affiliation implied.
- Output: `chadwick-sunglasses-smoke-v1.glb`, assigned to men's Travel accessories. Original source is not served in the public directory.

## Static garment collection — CC0

Source: MakeHuman system garment assets, adapted by Kasper Olesen (CharacterCreator). [Export licence at pinned revision](https://github.com/kblood/CharacterCreator/blob/852e48f316b90a0937234886630e4fb4cdfd1f78/LICENSE-NOTES.md): CC0 1.0 for generated garment GLBs. No GPL program code is copied. These are avatar garment meshes, not product scans or photographs. GEOSTORE extracts the unmorphed base mesh, UV0, original base-color factors and images, and normal maps when supplied; strips rigging, all morphs, custom tint masks and unused textures. Original applied morph weights and custom tint effects are not reproduced. Browser appearance and fit require visual review. All files are fictional demo presentations.

| File | Original Git blob | Delivered Git blob | Triangles | Texture sizes | Bytes |
| --- | --- | --- | ---: | --- | ---: |
| makehuman-shirt-v1.glb | c46eb5a6afadedba00eae10a77aebcd6ad326233 | b52999ef60a17f8b71d26d4dbddbc44a290f450e | 2688 | 1024×832 | 113896 |
| makehuman-hoodie-v1.glb | 85999d3584078c11e9e4637ea53d88b150a775c3 | cbdccc45607e8a024a4811314eb7a0af28a3749f | 3176 | 1024×992 | 142200 |
| makehuman-jeans-v1.glb | 10b38785efef7196bc9903c9d8cdf236d28dc584 | f5811d0c55e67941716e2937e70d5114c838de0a | 1712 | 832×608, 416×304 | 139032 |
| makehuman-skirt-v1.glb | 66dfcda7c74f9e9e5ea910376815a92ce73981e7 | 19d4f090c914c8722e56e779871e3d8e9be379d9 | 728 | 832×416, 416×208 | 53552 |

### Additional static garments and footwear

Same pinned source and license as above. Original base mesh only; no claim of fitted or scanned retail products. Boots are a pair; fallback artwork may be generic footwear.

| File | Original Git blob | Delivered Git blob | Triangles | Texture sizes | Bytes |
| --- | --- | --- | ---: | --- | ---: |
| makehuman-jacket-v1.glb | 6f1d075b1c041a67e15af98395769e0c5fa915b9 | ec302b3c22cd44ddd76ba08bba456a85bdec8e96 | 3668 | 1024×992, 512×496 | 178944 |
| makehuman-trenchcoat-v1.glb | 884ff52473361f26098bfa2fe135ff17648d9120 | f1ad0d48f65a0255f6a2a1a545c8eb181457492a | 4480 | 1024×800, 512×400 | 201996 |
| makehuman-tshirt-v1.glb | ce7966dfd52c4bc6158e1e3b21969e6a63b066da | c0845768564521df38b9055b61cfb253a8f5f06d | 1528 | 992×416, 496×208 | 82276 |
| makehuman-boots-v1.glb | 7fea477d6496c9ccbfc4694a06ecebe9ed80abec | 046d5c70e4e27e5a9c52714b03f3d5adf8118d5b | 3204 | 832×1024 | 184708 |

## Asset quality gate

The registry is classified by provenance: authored third-party mesh, adapted CC0 avatar mesh, procedural demo, or custom unreviewed asset. The viewer identifies the *actually displayed* geometry: a loading or fallback procedural mesh must not be called an authored asset. A custom path is not evidence of a verified licence or photorealism. The unified test validates every registered asset against the bounded parser, triangle count, image dimensions and total decoded pixel budget, demo assignment, and source metadata. The browser test checks a licensed GLB response and whether the UI correctly reports imported versus fallback rendering. It does not substitute for manual visual review or require WebGL on unsupported devices.

The original, unmodified Khronos Chronograph Watch (source blob de20dee50756f8720b2107b58591cce3505c96ab) is not compatible with the bounded loader: its multiple parts exceed the current expanded vertex budget, its transparent glass/animation/extensions need adaptation, and its original dial/backplate/clasp carry third-party marks. [Source and licence](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ChronographWatch). Do not remove arbitrary triangles or loosen the mobile resource limits merely to accept it.

## Offline candidate inspection

Run `node scripts/auditNexusCandidate.mjs path/to/model.glb` (or `.gltf` metadata). This non-mutating report lists instance-expanded geometry, the largest material/mesh parts, minimum triangle reduction required, and adaptation blockers. Binary compatibility is separately checked using the production parser and decoded-image budget preflight. Exit 2 means the candidate has not passed binary compatibility. Licence verification and actual visual review remain mandatory; the report neither simplifies meshes nor approves a candidate. Current limits remain 60,000 triangles, 8 MiB per GLB, and 8,388,608 decoded texture pixels. The examined ChronographWatch glTF metadata contains 100,002 triangles across its mesh definitions; a full export must be reduced by at least 40,002 triangles if each mesh is instantiated once. Preserve silhouette, UV seams and fine watch details with an offline topology-aware simplifier; do not discard arbitrary triangles.

## Chronograph — static gold adaptation

Original: [Chronograph Watch](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ChronographWatch), © 2025 Darmstadt Graphics Group GmbH, Eric Chadwick, based on [Chronograph Watch Mudmaster by graphiccompressor](https://skfb.ly/oAsPA), both CC BY 4.0. Source JSON Git blob `878a853c44612d57aeefee031dbcaa471eec0758`; binary blob `4429e1a58b5b4c71fa3d0a2a5f94db81cb0432f9`. Delivered `chadwick-chronograph-gold-v1.glb`, Git blob `f1ef7d14b963e57ea850a85c059300364e6d25c9`. Static transforms baked; animation, original trademark-bearing textures, optical glass and material variants omitted; new scalar materials. Normal-aware spatial clustering per primitive with degenerate/duplicate face removal and flipped-face rescue; not a guaranteed topology-preserving decimator. Original 100002 triangles, output 59696; 1921256 bytes. The source includes 62 glass triangles omitted to avoid an opaque cover over the dial. No original textures are included; printed dial markings and optical effects may be lost. Geometry itself has not been manually inspected for marks. Manual visual review remains mandatory; this is an adapted demo, not an inventory product. The prior candidate warning refers to the unmodified source.

Conversion measurements:
```json
[
  {
    "buttonStep": 0.075,
    "triangles": 60289,
    "maxShift": 0.08072475336193949
  },
  {
    "buttonStep": 0.076,
    "triangles": 60173,
    "maxShift": 0.0708189516644549
  },
  {
    "buttonStep": 0.077,
    "triangles": 60281,
    "maxShift": 0.06948271218666809
  },
  {
    "buttonStep": 0.078,
    "triangles": 59696,
    "maxShift": 0.07464822561253902
  }
]
```

## Stylized travel backpack — CC0

Quaternius backpack, copied byte-for-byte from [the pinned source repository](https://github.com/Malcolmnixon/godot-xr-dungeon-template/blob/0806bc05acdafa34e5f2db6a27baa7db8eae6157/assets/quaternius/backpack.glb), whose [asset statement](https://github.com/Malcolmnixon/godot-xr-dungeon-template/blob/0806bc05acdafa34e5f2db6a27baa7db8eae6157/README.md) specifies CC0 or MIT assets. Quaternius's older RPG pack and backpack listings identify CC0 public-domain releases (https://quaternius.com/packs/rpg.html; https://poly.pizza/m/2g9Jm7kvIU; https://poly.pizza/m/vF7TuXCPDH). The exact original distribution variant was not independently matched against its download; the pinned mirror is the binary source. File: quaternius-backpack-v1.glb, Git blob 7a755f572b28448071c2d9fecf50383e26d7aeb9, 76304 bytes, 3960 triangles, 3 scalar materials; no image textures. This is a stylized game asset, not a photoreal retail scan. It is classified separately as authored-stylized and assigned to men's Travel bag slot. No original geometry or material changes. Existing bounds and demo/inventory separation retained. Actual visual review remains outstanding. The realistic Mint/Innerscene candidates were not transferred because direct binary download was inaccessible in this environment.

## Studio renderer refinement

Analytic roughness-dependent softbox reflections, explicit sRGB conversion for sampled base-color images and procedural colors, filmic tone mapping, power-of-two imported texture mipmaps, and an approximate screen-space contact shadow. Imported linear color factors retain their existing square-root encoding; tangent construction is skipped for meshes without a normal map. No HDR photograph, ray-traced reflection, actual cast shadow, extra remote asset, or continuous animation is used. The browser shader smoke compiles/links the exact shader source and compares actual GPU pixels for textile and metal whenever WebGL is available. Unavailable contexts are logged separately; SVG fallback is not counted as a GPU rendering pass. Manual visual assessment remains required.

## Direct model interaction

Pointer capture supports one-pointer horizontal rotation and bounded tilt, two-pointer pinch quantized to the same five zoom levels as the inspector, and cancellation on pointer loss. The focusable stage also supports arrow keys, plus/minus, and Home reset. No wheel interception, animation loop or changes to global page zoom; touch-action is scoped to the model stage. Unit tests cover gesture math; browser smoke exercises mouse dragging, keyboard and shared zoom. Physical multi-touch device behavior still requires hands-on review.

## Cinematic showroom

Six distinct local CSS architectural profiles (atelier, urban, horizon, gallery, track, salon), localized world captions, individual display surfaces and responsive card grids. Only the decorative backdrop is keyed for the brief style transition; item buttons, focus, pins, undo and inventory separation are preserved. No extra assets or canvases are loaded. Reduced-motion and light modes suppress transition/decorative layers. Browser smoke checks all six profiles for bounded and non-overlapping inspect buttons, and captures two showroom variants. This is a CSS-based showroom, not a photoreal 3D room; visual quality needs manual review.
