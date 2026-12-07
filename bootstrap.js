(async () => {

if (window.__IPAD_LLM__) return;
window.__IPAD_LLM__=true;

const MODEL_URL =
"https://otheruser.github.io/models/smollm-360m-q4.gguf";

const ui=document.createElement("div");

ui.innerHTML=`
<div id="llmBox"
style="
position:fixed;
top:12px;
right:12px;
width:380px;
height:480px;
background:#fff;
border:1px solid #000;
z-index:2147483647;
padding:8px;
font-family:sans-serif;
overflow:auto;
">

<h3>Mini LLM</h3>

<div id="status">Ready</div>

<progress
id="dlbar"
value="0"
max="100"
style="width:100%;">
</progress>

<br><br>

<textarea
id="prompt"
style="width:100%;height:120px;">
</textarea>

<button id="load">
Load Model
</button>

<button id="run">
Run
</button>

<pre id="out"></pre>

</div>`;

document.body.appendChild(ui);

let modelBlob=null;
let llm=null;

async function fetchWithProgress(url){

const response=await fetch(url);

const total=
parseInt(
response.headers.get("content-length")
|| 0
);

const reader=
response.body.getReader();

let received=0;

let chunks=[];

while(true){

const {done,value} =
await reader.read();

if(done) break;

chunks.push(value);

received += value.length;

if(total){

const pct=
Math.floor(
(received/total)*100
);

document
.getElementById("dlbar")
.value=pct;

document
.getElementById("status")
.textContent=
"Downloading model "
+pct+
"%";
}
}

return new Blob(chunks);
}

document
.getElementById("load")
.onclick=async()=>{

try{

document
.getElementById("status")
.textContent=
"Checking cache...";

const cache =
await caches.open("local-llm");

let cached =
await cache.match(MODEL_URL);

if(cached){

document
.getElementById("status")
.textContent=
"Using cached model";

modelBlob =
await cached.blob();

return;
}

modelBlob =
await fetchWithProgress(MODEL_URL);

await cache.put(
MODEL_URL,
new Response(modelBlob)
);

document
.getElementById("status")
.textContent=
"Model downloaded";

}
catch(e){

document
.getElementById("status")
.textContent=
e.message;
}
};

document
.getElementById("run")
.onclick=async()=>{

document
.getElementById("out")
.textContent=
"LLM runtime not yet attached";

};

})();
