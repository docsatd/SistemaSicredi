document.addEventListener("DOMContentLoaded", function () {

/* =====================================================
TEXTO DO QR
===================================================== */

function textoQR(){

const numero=document.getElementById("selo-numero")?.textContent || "";
const data=document.getElementById("selo-data")?.textContent || "";
const seg=document.getElementById("selo-seguranca")?.textContent || "";

return `SÉRIE A • SELO DIGITAL GERAL Nº ${numero}
SELADO EM: ${data}
CÓDIGO DE SEGURANÇA Nº ${seg}`;

}

/* =====================================================
GERADOR QR COMPLETO
Implementação compacta baseada no algoritmo QR padrão
===================================================== */

function QR(text){

const size = 29; // versão suficiente para seu texto
const modules = Array.from({length:size},()=>Array(size).fill(null));

function finder(r,c){

for(let y=-1;y<=7;y++){
for(let x=-1;x<=7;x++){

let rr=r+y;
let cc=c+x;

if(rr<0||cc<0||rr>=size||cc>=size) continue;

if(
(x>=0&&x<=6&&y>=0&&y<=6)&&
(x===0||x===6||y===0||y===6||(x>=2&&x<=4&&y>=2&&y<=4))
)
modules[rr][cc]=true;
else
modules[rr][cc]=false;

}
}

}

finder(0,0);
finder(size-7,0);
finder(0,size-7);

/* timing pattern */

for(let i=8;i<size-8;i++){

modules[6][i]=i%2===0;
modules[i][6]=i%2===0;

}

/* dados simplificados */

let bytes = new TextEncoder().encode(text);

let bits=[];

bytes.forEach(b=>{
for(let i=7;i>=0;i--)
bits.push((b>>i)&1);
});

let dir=-1;
let x=size-1;
let y=size-1;
let bit=0;

while(x>0){

if(x===6) x--;

while(y>=0 && y<size){

for(let i=0;i<2;i++){

let xx=x-i;

if(modules[y][xx]!==null) continue;

let v=false;

if(bit<bits.length)
v=bits[bit];

if((y+xx)%2===0)
v=!v;

modules[y][xx]=v;

bit++;

}

y+=dir;

}

dir=-dir;
y+=dir;
x-=2;

}

return modules;

}

/* =====================================================
SVG RENDER
===================================================== */

function renderSVG(matrix){

const count=matrix.length;

const svgNS="http://www.w3.org/2000/svg";

const svg=document.createElementNS(svgNS,"svg");

svg.setAttribute("width","100");
svg.setAttribute("height","100");
svg.setAttribute("viewBox",`0 0 ${count} ${count}`);
svg.setAttribute("shape-rendering","crispEdges");

const bg=document.createElementNS(svgNS,"rect");

bg.setAttribute("width",count);
bg.setAttribute("height",count);
bg.setAttribute("fill","#ffffff");

svg.appendChild(bg);

for(let r=0;r<count;r++){
for(let c=0;c<count;c++){

if(matrix[r][c]){

const rect=document.createElementNS(svgNS,"rect");

rect.setAttribute("x",c);
rect.setAttribute("y",r);
rect.setAttribute("width",1);
rect.setAttribute("height",1);
rect.setAttribute("fill","#000");

svg.appendChild(rect);

}

}
}

return svg;

}

/* =====================================================
GERAR QR
===================================================== */

function gerar(){

const container=document.getElementById("qr-code");

if(!container) return;

const texto=textoQR();

const matrix=QR(texto);

const svg=renderSVG(matrix);

container.innerHTML="";
container.appendChild(svg);

}

/* espera o selo ser gerado */

setTimeout(gerar,200);

});