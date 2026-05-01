(function(){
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
  b.style="position:fixed;right:10px;top:"+top+"px;z-index:999999;background:#000;color:#0f0;padding:8px 10px;border-radius:8px;font-size:12px;font-family:sans-serif;";
  document.body.appendChild(b);
  return b;
}

function fields(){
  return [...document.querySelectorAll("input,select,textarea")];
}

function detect(el){
  let k=(el.name+el.id+el.placeholder).toLowerCase();

  if(k.includes("user")||k.includes("login")) return "user";
  if(k.includes("pass")) return "pass";
  if(k.includes("name")) return "name";
  if(k.includes("phone")||k.includes("tel")) return "phone";
  if(k.includes("mail")) return "email";
  if(k.includes("bank")) return "bank";

  return null;
}

function trigger(el){
  el.dispatchEvent(new Event("input",{bubbles:true}));
  el.dispatchEvent(new Event("change",{bubbles:true}));
}

function fill(profile){
  fields().forEach(el=>{
    let type=detect(el);
    if(!type || !profile[type]) return;

    if(el.type==="checkbox"){
      el.checked=true;
    }
    else if(el.tagName==="SELECT"){
      for(let o of el.options){
        if(
          o.text.toLowerCase().includes(profile[type].toLowerCase()) ||
          o.value.toLowerCase().includes(profile[type].toLowerCase())
        ){
          el.value=o.value;
          break;
        }
      }
    }
    else{
      el.value=profile[type];
    }

    trigger(el);
  });
}

function panel(){
  let box=document.createElement("div");
  box.style="position:fixed;right:10px;top:60px;z-index:999999;background:#111;color:#0f0;padding:10px;border-radius:10px;font-size:12px;";
  box.innerHTML="AF TOOL";
  document.body.appendChild(box);
}

let saveBtn=btn("💾 Save",100);
let fillBtn=btn("⚡ Fill",140);
let showBtn=btn("📂",180);
let clearBtn=btn("🗑",220);

saveBtn.onclick=function(){
  let p={};
  fields().forEach(el=>{
    let t=detect(el);
    if(!t) return;
    p[t]=prompt("Nhập "+t,p[t]||"")||"";
  });

  let name=prompt("Tên profile?");
  if(!name) return;

  profiles[name]=p;
  save();

  alert("Đã lưu profile");
};

fillBtn.onclick=function(){
  let names=Object.keys(profiles);
  if(!names.length){
    alert("Chưa có profile");
    return;
  }

  let pick=prompt("Chọn: "+names.join(","));
  if(!profiles[pick]) return;

  fill(profiles[pick]);
};

showBtn.onclick=function(){
  alert(JSON.stringify(profiles,null,2));
};

clearBtn.onclick=function(){
  if(confirm("Xoá hết profile?")){
    localStorage.removeItem(KEY);
    profiles={};
  }
};

})();
