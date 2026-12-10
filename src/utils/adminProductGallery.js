// Local gallery draft ordering. Never uploads or deletes a stored file.
const validIndex=(rows,index)=>Number.isInteger(index)&&index>=0&&index<rows.length;
export function galleryMovePhoto(rows,from,to) {
  if(!Array.isArray(rows)||!validIndex(rows,from)||!validIndex(rows,to)||from===to)return rows;
  const next=[...rows];
  next.splice(to,0,next.splice(from,1)[0]);
  return next;
}
export function galleryMovedIndex(index,from,to) {
  if(index===from)return to;
  if(from<to&&index>from&&index<=to)return index-1;
  if(to<from&&index>=to&&index<from)return index+1;
  return index;
}
export function galleryRemovedIndex(index,removed,oldLength) {
  const next=index>removed?index-1:index;
  return Math.max(0,Math.min(next,oldLength-2));
}
export function galleryReplacePhoto(rows,index,expected,replacement) {
  if(!Array.isArray(rows)||!validIndex(rows,index)||rows[index]!==expected||typeof replacement!=='string'||!replacement)return rows;
  return rows.map((value,i)=>i===index?replacement:value);
}
