// Fixed, local visual directions. No external imagery or user-provided CSS.
const profiles=Object.freeze({
 classic:Object.freeze({architecture:'atelier',ka:'თბილი ატელიე',en:'Warm atelier',ru:'Тёплое ателье'}),
 street:Object.freeze({architecture:'urban',ka:'ქალაქის სტუდია',en:'Urban studio',ru:'Городская студия'}),
 travel:Object.freeze({architecture:'horizon',ka:'მოგზაურობის ჰორიზონტი',en:'Travel horizon',ru:'Горизонт путешествий'}),
 minimal:Object.freeze({architecture:'gallery',ka:'მინიმალისტური გალერეა',en:'Minimal gallery',ru:'Минималистичная галерея'}),
 sport:Object.freeze({architecture:'track',ka:'სპორტული არენა',en:'Sport arena',ru:'Спортивная арена'}),
 luxury:Object.freeze({architecture:'salon',ka:'პრემიუმ სალონი',en:'Luxury salon',ru:'Премиальный салон'})
});
export function nexusShowroomProfile(style,lang='ka'){
 const row=Object.hasOwn(profiles,style)?profiles[style]:profiles.classic;
 return {architecture:row.architecture,label:row[lang]&&['ka','en','ru'].includes(lang)?row[lang]:row.ka};
}
