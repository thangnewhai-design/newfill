(function(){
try{
if(window._proAF)return;
window._proAF=1;

let KEY="pro_af_profiles";
let profiles=JSON.parse(localStorage.getItem(KEY)||"{}");

function save(){
localStorage.setItem(KEY,JSON.stringify(profiles));
}

function btn(text,top){
let b=document.createElement("div");
b.innerText=text;
b.style="position:fixed;right:10px;top:"+top+"px;z-index:999999;background:#000;color:#0f0;padding:8px;border-radius:8px;font-size:12px;";
document.body.appendChild(b);
return b;
}

function fields(){
return [...document.querySelectorAll("input,select,textarea")];
}

function detect(e){
let k=(e.name+e.id+e.placeholder).toLowerCase();
if(k.includes("user"))return"user";
if(k.includes("pass"))return"pass";
if(k.includes("name"))return"name";
if(k.includes("phone")||k.includes("tel"))return"phone";
if(k.includes("bank"))return"bank";
return null;
}

function fill(p){
fields().forEach(e=>{
let t=detect(e);
if(!t||!p[t])return;

if(e.type==="checkbox"){e.checked=true;}
else if(e.tagName==="SELECT"){
for(let o of e.options){
if(o.text.toLowerCase().includes(p[t].toLowerCase())){
e.value=o.value;break;
}}
}else{
e.value=p[t];
}

e.dispatchEvent(new Event("input",{bubbles:true}));
e.dispatchEvent(new Event("change",{bubbles:true}));
});
}

let s=btn("💾",100);
let f=btn("⚡",140);

s.onclick=function(){
let p={};
fields().forEach(e=>{
let t=detect(e);
if(!t)return;
p[t]=prompt(t,p[t]||"")||"";
});
let n=prompt("name?");
if(!n)return;
profiles[n]=p;
save();
alert("saved");
};

f.onclick=function(){
let n=Object.keys(profiles);
if(!n.length){alert("no profile");return;}
let c=prompt(n.join(","));
if(!profiles[c])return;
fill(profiles[c]);
};

}catch(e){
alert("ERROR: "+e.message);
}
})();
