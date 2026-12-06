// Every .jpg in src/assets/photos is loaded automatically (sorted by file name). Replace/add files there.
const m=import.meta.glob('./assets/photos/*.jpg',{eager:true,import:'default'});
const photos=Object.keys(m).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).map(k=>m[k]);
export default photos;
