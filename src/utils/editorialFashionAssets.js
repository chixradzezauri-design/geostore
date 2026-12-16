// Cropped photographs from the owner-approved editorial concept.
import hero from '../assets/editorial-fashion/hero-models.webp';
import clothing from '../assets/editorial-fashion/category-clothing.webp';
import shoes from '../assets/editorial-fashion/category-shoes.webp';
import accessories from '../assets/editorial-fashion/category-accessories.webp';
import showroom from '../assets/editorial-fashion/collection-showroom.webp';
export const editorialHeroImage=hero;
export const editorialShowroomImage=showroom;
export function editorialCategoryImage(kind){
 return kind==='clothing'?clothing:kind==='shoes'?shoes:kind==='accessories'?accessories:'';
}
