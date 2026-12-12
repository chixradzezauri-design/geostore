import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {parseNexusGlb,nexusImageDimensions} from '../src/utils/nexusGlb.js';
import {getNexusAuthoredAsset} from '../src/utils/nexusAuthoredAssets.js';
import {NEXUS_DEMO_ITEMS} from '../src/utils/nexusDemoData.js';
const records=[
  {
    "key": "nexus-demo:classic:top",
    "filename": "makehuman-shirt-v1.glb",
    "sha": "b52999ef60a17f8b71d26d4dbddbc44a290f450e",
    "triangles": 2688,
    "dims": [
      [
        1024,
        832
      ]
    ],
    "normal": false,
    "bytes": 113896,
    "labels": [
      "ღია ლურჯი პერანგი",
      "Light blue shirt",
      "Голубая рубашка"
    ]
  },
  {
    "key": "nexus-demo:street:top",
    "filename": "makehuman-hoodie-v1.glb",
    "sha": "cbdccc45607e8a024a4811314eb7a0af28a3749f",
    "triangles": 3176,
    "dims": [
      [
        1024,
        992
      ]
    ],
    "normal": false,
    "bytes": 142200,
    "labels": [
      "ნაცრისფერი ჰუდი",
      "Grey hoodie",
      "Серое худи"
    ]
  },
  {
    "key": "nexus-demo:luxury:bottom",
    "filename": "makehuman-jeans-v1.glb",
    "sha": "f5811d0c55e67941716e2937e70d5114c838de0a",
    "triangles": 1712,
    "dims": [
      [
        832,
        608
      ],
      [
        416,
        304
      ]
    ],
    "normal": true,
    "bytes": 139032,
    "labels": [
      "ლურჯი ჯინსი",
      "Blue denim jeans",
      "Синие джинсы"
    ]
  },
  {
    "key": "nexus-demo:women:classic:bottom",
    "filename": "makehuman-skirt-v1.glb",
    "sha": "19d4f090c914c8722e56e779871e3d8e9be379d9",
    "triangles": 728,
    "dims": [
      [
        832,
        416
      ],
      [
        416,
        208
      ]
    ],
    "normal": true,
    "bytes": 53552,
    "labels": [
      "მუქი ქვედაბოლო",
      "Dark skirt",
      "Тёмная юбка"
    ]
  },
  {
    "key": "nexus-demo:travel:outer",
    "filename": "makehuman-jacket-v1.glb",
    "sha": "ec302b3c22cd44ddd76ba08bba456a85bdec8e96",
    "triangles": 3668,
    "dims": [
      [
        1024,
        992
      ],
      [
        512,
        496
      ]
    ],
    "normal": true,
    "bytes": 178944,
    "labels": [
      "ყავისფერი ქურთუკი",
      "Brown jacket",
      "Коричневая куртка"
    ]
  },
  {
    "key": "nexus-demo:women:travel:outer",
    "filename": "makehuman-trenchcoat-v1.glb",
    "sha": "f1ad0d48f65a0255f6a2a1a545c8eb181457492a",
    "triangles": 4480,
    "dims": [
      [
        1024,
        800
      ],
      [
        512,
        400
      ]
    ],
    "normal": true,
    "bytes": 201996,
    "labels": [
      "მუქი გრძელი ტრენჩი",
      "Dark long trench coat",
      "Тёмный длинный тренч"
    ]
  },
  {
    "key": "nexus-demo:sport:top",
    "filename": "makehuman-tshirt-v1.glb",
    "sha": "c0845768564521df38b9055b61cfb253a8f5f06d",
    "triangles": 1528,
    "dims": [
      [
        992,
        416
      ],
      [
        496,
        208
      ]
    ],
    "normal": true,
    "bytes": 82276,
    "labels": [
      "ლურჯი მაისური",
      "Blue tee",
      "Синяя футболка"
    ]
  },
  {
    "key": "nexus-demo:luxury:shoes",
    "filename": "makehuman-boots-v1.glb",
    "sha": "046d5c70e4e27e5a9c52714b03f3d5adf8118d5b",
    "triangles": 3204,
    "dims": [
      [
        832,
        1024
      ]
    ],
    "normal": false,
    "bytes": 184708,
    "labels": [
      "ყავისფერი ჩექმები",
      "Brown boots",
      "Коричневые ботинки"
    ]
  }
];
test('eight licensed garments and footwear models are static, integrity-checked and compatible with the bounded loader',()=>{
 for(const r of records){const glb=readFileSync(new URL('../public/nexus-models/'+r.filename,import.meta.url));assert.equal(glb.length,r.bytes);assert.equal(createHash('sha1').update('blob '+glb.length+String.fromCharCode(0)).update(glb).digest('hex'),r.sha);const j=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString('utf8'));assert.equal(j.nodes.length,1);assert.equal(j.skins,undefined);assert.equal(j.extensionsUsed,undefined);assert.equal(j.meshes[0].primitives[0].targets,undefined);const [b]=parseNexusGlb(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength));assert.equal(b.vertices.length/39,r.triangles);assert.ok(b.vertices.every(Number.isFinite));assert.deepEqual(nexusImageDimensions(b.texture),r.dims[0]);assert.equal(Boolean(b.normalTexture),r.normal);if(r.normal)assert.deepEqual(nexusImageDimensions(b.normalTexture),r.dims[1]);const a=getNexusAuthoredAsset(r.key),item=NEXUS_DEMO_ITEMS.find(i=>i.demoKey===r.key);assert.equal(a.license,'CC0 1.0');assert.equal(item.model,a.path);assert.equal(item.label.en,r.labels[1]);assert.equal(item.demoOnly,true);}
});
