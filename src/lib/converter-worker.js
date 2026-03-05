const CHUNK_SIZE = 2 * 1024 * 1024;

self.onmessage = async (e) => {

try{

const { file, compress } = e.data;

let workingFile = file;

if (compress) {
workingFile = await compressImage(file);
}

const totalChunks = Math.ceil(workingFile.size / CHUNK_SIZE);

let base64Parts = [];

for (let i = 0; i < totalChunks; i++) {

const start = i * CHUNK_SIZE;
const end = Math.min(start + CHUNK_SIZE, workingFile.size);

const blob = workingFile.slice(start, end);

const chunk = await blobToBase64(blob);

base64Parts.push(chunk.split(',')[1]);

self.postMessage({
type: "progress",
progress: Math.round(((i + 1) / totalChunks) * 100)
});

}

const raw = base64Parts.join("");

self.postMessage({
type: "done",
raw,
dataUrl: `data:${workingFile.type};base64,${raw}`,
mime: workingFile.type
});

}catch(err){

console.error("Worker failure",err);

self.postMessage({
type:"error",
error:"Worker conversion failed"
});

}

};

function blobToBase64(blob){

return new Promise((resolve,reject)=>{

try{

const reader=new FileReader();

reader.onload=()=>resolve(reader.result);
reader.onerror=(err)=>{
console.error("FileReader error",err);
reject(err);
};

reader.readAsDataURL(blob);

}catch(err){

reject(err);

}

});

}

async function compressImage(file){

try{

const bitmap = await createImageBitmap(file);

const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);

const ctx = canvas.getContext("2d");

ctx.drawImage(bitmap,0,0);

const blob = await canvas.convertToBlob({
type:"image/jpeg",
quality:0.8
});

return blob;

}catch(err){

console.error("Compression failed",err);
return file;

}

}