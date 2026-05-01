(function(){
if(window._proAF)return;
window._proAF=1;

let KEY="pro_af_profiles";
let profiles=JSON.parse(localStorage.getItem(KEY)||"{}");

function save(){localStorage.setItem(KEY,JSON.stringify(profiles));}

function btn(t,y){
let b=document.createElement("div");
b.innerText=t;
b.style="position:fixed;right:10px;top:"+y+"px;z-index:999999;background:#000;color:#0f0;padding:8px;border-radius:8px;font-size:12px;";
document.body.appendChild(b);
return b;
}

function detect(e){
let k=(e.name+e.id+e.placeholder).toLowerCase();
if(k.includes("user"))return"user";
if(k.includes("pass"))return"pass";
if(k.includes("name"))return"name";
if(k.includes("phone")||k.includes("tel"))return"phone";
return null;
}

function inputReal(el,val){
el.focus();
el.value=val;

// 👇 trick cho React
el.dispatchEvent(new Event("input",{bubbles:true}));
el.dispatchEvent(new Event("change",{bubbles:true}));
}

function clickPassword(pwd){
pwd.split("").forEach((d,i)=>{
setTimeout(()=>{
let btn=[...document.querySelectorAll("button,div,span")]
.find(e=>e.innerText.trim()==d);
if(btn) btn.click();
},i*300);
});
}

function fill(p){
document.querySelectorAll("input").forEach(e=>{
let t=detect(e);
if(!t||!p[t])return;

if(t==="pass"){
clickPassword(p[t]);
}else{
inputReal(e,p[t]);
}
});
}

let s=btn("💾",100);
let f=btn("⚡",140);

s.onclick=function(){
let p={};
document.querySelectorAll("input").forEach(e=>{
let t=detect(e);
if(!t)return;
p[t]=prompt(t,p[t]||"")||"";
});
let n=prompt("name?");
if(!n)return;
profiles[n]=p;
save();
};

f.onclick=function(){
let n=Object.keys(profiles);
if(!n.length)return alert("no profile");
let c=prompt(n.join(","));
if(!profiles[c])return;
fill(profiles[c]);
};

})();
