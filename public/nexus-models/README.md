# GEOSTORE NEXUS — reviewed 3D assets

The built-in items are fictional procedural demo models, not scans or photographs of inventory. To replace them with a professionally authored model:

1. Export a **static GLB 2.0** file with one baked mesh and one identity-transform node in a single scene. Triangulate, apply transforms, include normals and UV0. Merge objects before export. Up to 16 triangle primitives/materials are supported. Use opaque materials.
2. Embed all buffers and base-color, normal, and metallic-roughness PNG/JPEG images. Maximum file 8 MiB, 180,000 expanded vertices, eight images, each image max 3 MiB and 2048×2048; cumulative decoded image budget 8,388,608 pixels. No external resources, animations, compression extensions, skinning, node transforms, transparency or extension-based materials. The renderer supports base color texture/factor, tangent-space normal texture/scale, metallic-roughness texture (G/B channels) and scalar factors, with GGX direct studio lights. It is not a full glTF renderer: no image-based lighting, transmission, emissive, occlusion or advanced extensions. Built-in demos use an original generated micro-surface map.
3. Verify asset license, exact product match, and visual quality. Add the reviewed binary under `public/nexus-models/` using a lowercase versioned filename e.g. `shoe-v1.glb`. Do not put credentials or customer data into assets.
4. After deployment, enter `/nexus-models/shoe-v1.glb` in the NEXUS piece editor, apply to the shared draft, verify preview, then publish through the existing storefront configuration. Blank restores procedural model. Missing, invalid, unsupported or failed GPU assets fall back safely.
5. For photography use the existing image field. Imported assets remain demo presentation until the independently verified catalogue link is configured.

This directory does not contain commercially authored assets yet. The import pipeline is not a claim that such assets were purchased, created, scanned, or validated.
