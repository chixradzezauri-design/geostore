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
