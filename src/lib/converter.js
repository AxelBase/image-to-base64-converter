import JSZip from "jszip";

const MB = 1024 * 1024;

export const MAX_FILE_SIZE = 500 * MB;

export const ALLOWED_TYPES = [
"image/png",
"image/jpeg",
"image/gif",
"image/bmp",
"image/webp"
];

export function validateImage(file){

try{

if(!file) return {valid:false,error:"No file"};

if(!ALLOWED_TYPES.includes(file.type)){
return {valid:false,error:"Unsupported format"};
}

if(file.size>MAX_FILE_SIZE){
return {valid:false,error:"Max size 500MB"};
}

return {valid:true};

}catch(err){

console.error("validateImage error",err);
return {valid:false,error:"Validation failed"};

}

}

export function sanitizeFilename(name){

try{

return name
.replace(/\.[^/.]+$/,"")
.replace(/[^a-z0-9-_]/gi,"_")
.toLowerCase();

}catch(err){

console.error("sanitizeFilename error",err);
return "file";

}

}

export async function copyToClipboard(text){

try{

await navigator.clipboard.writeText(text);
return true;

}catch(err){

console.warn("Clipboard API failed, fallback",err);

try{

const t=document.createElement("textarea");

t.value=text;

document.body.appendChild(t);

t.select();

document.execCommand("copy");

document.body.removeChild(t);

return true;

}catch(err2){

console.error("Clipboard fallback failed",err2);
return false;

}

}

}

export function downloadImage(dataUrl,name){

try{

const a=document.createElement("a");

a.href=dataUrl;
a.download=name;

document.body.appendChild(a);
a.click();
document.body.removeChild(a);

}catch(err){

console.error("downloadImage error",err);

}

}

export async function downloadZip(results){

try{

const zip=new JSZip();

results.forEach(r=>{

try{

if(r.raw){

const safe=sanitizeFilename(r.name);

zip.file(`${safe}.txt`,r.raw);

}

}catch(err){

console.error("zip item error",err);

}

});

const blob=await zip.generateAsync({type:"blob"});

const a=document.createElement("a");

a.href=URL.createObjectURL(blob);
a.download="base64_batch.zip";

document.body.appendChild(a);
a.click();
document.body.removeChild(a);

}catch(err){

console.error("downloadZip error",err);

}

}