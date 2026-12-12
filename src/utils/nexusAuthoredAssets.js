// Professionally authored third-party demo assets; not actual GEOSTORE inventory.
const variants=[["midnight",5,"street"],["beach",7,"classic"],["street",8,"travel"]];
export const NEXUS_AUTHORED_ASSETS=Object.freeze({...Object.fromEntries(variants.map(([variant,,style])=>['nexus-demo:'+style+':shoes',Object.freeze({path:'/nexus-models/shopify-sneaker-'+variant+'-v1.glb',variant,triangles:22700,credit:'Shopify (2021)',license:'CC BY 4.0',source:'https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe',licenseUrl:'https://creativecommons.org/licenses/by/4.0/'})])),
 'nexus-demo:travel:accessory':Object.freeze({path:'/nexus-models/chadwick-sunglasses-smoke-v1.glb',variant:'Smoke',kind:'sunglasses',triangles:13396,credit:'Eric Chadwick / Darmstadt Graphics Group GmbH (2024)',license:'CC BY 4.0',source:'https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/SunglassesKhronos',licenseUrl:'https://creativecommons.org/licenses/by/4.0/'})
});
export function getNexusAuthoredAsset(key){return Object.hasOwn(NEXUS_AUTHORED_ASSETS,key)?NEXUS_AUTHORED_ASSETS[key]:null;}
