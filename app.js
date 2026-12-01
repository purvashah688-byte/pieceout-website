var CONTACT_EMAIL="purva.shah.688@gmail.com";
var PRODUCTS=[
["fuji-garden","Fuji Garden","For calm minds."],["expensive-shit","Expensive Shit","I like expensive shit."],
["virat-kohli","Virat Kohli","The king still rises.","new"],["starboy","Starboy","Max mode. no limits."],
["fight-club","Fight Club","1999 classic."],["spider-man","Spider-Man","Your friendly neighbourhood puzzle.","new"],
["golden-hour","Golden Hour","For late nights."],["stadium-dreams","Stadium Dreams","For late nights."],
["billie-blue-pop","Billie Blue","Hit me hard and soft."],["mystery","Mystery Puzzle","Same thrill. different story."],
["cherry-pick","Cherry Pick","Sweet. messy. yours."],["f1-speed","F1 Speed","No limits.","sold"]];
var frame="without";
function card(p,i){var b=p[3]=="sold"?'<span class="badge sold">sold out</span>':p[3]=="new"?'<span class="badge">new</span>':'';
var pr=frame=="with"?["1099","899"]:["999","799"];
return '<div class="card" data-i="'+i+'">'+b+'<img loading="lazy" src="https://www.pieceout.shop/products/'+p[0]+'.jpg" alt="'+p[1]+' puzzle can"><div class="in"><h3>'+p[1]+'</h3><div class="tag">'+p[2]+'</div><div class="price"><s>&#8377;'+pr[0]+'</s> <b>&#8377;'+pr[1]+'</b> &middot; free shipping</div></div></div>'}
function render(el,list){el.innerHTML=list.map(function(p){return card(p,PRODUCTS.indexOf(p))}).join("")}
document.addEventListener("DOMContentLoaded",function(){
var g=document.getElementById("grid");if(!g)return;
var limit=g.dataset.limit?+g.dataset.limit:99;
function draw(){render(g,PRODUCTS.slice(0,limit))}draw();
document.querySelectorAll(".filters button").forEach(function(b){b.onclick=function(){frame=b.dataset.f;document.querySelectorAll(".filters button").forEach(function(x){x.classList.toggle("on",x==b)});draw()}});
var m=document.getElementById("modal");
g.onclick=function(e){var c=e.target.closest(".card");if(!c||!m)return;var p=PRODUCTS[c.dataset.i];
document.getElementById("mimg").src="https://www.pieceout.shop/products/"+p[0]+".jpg";document.getElementById("mname").textContent=p[1];document.getElementById("mtag").textContent=p[2];
document.getElementById("mframe").value=frame;upd();document.getElementById("msold").style.display=p[3]=="sold"?"block":"none";document.getElementById("mbuy").style.display=p[3]=="sold"?"none":"inline-block";
document.getElementById("mbuy").dataset.name=p[1];m.classList.add("open")};
function upd(){var w=document.getElementById("mframe").value=="with";document.getElementById("mprice").textContent=w?"\u20B9899 (with frame)":"\u20B9799 (without frame)"}
if(m){document.getElementById("mframe").onchange=upd;document.getElementById("mx").onclick=function(){m.classList.remove("open")};
m.onclick=function(e){if(e.target==m)m.classList.remove("open")};
document.getElementById("mbuy").onclick=function(e){e.preventDefault();var n=this.dataset.name,f=document.getElementById("mframe").value;
location.href="contact.html?order="+encodeURIComponent(n+" ("+f+" frame)")}}
});
function sendInquiry(e){e.preventDefault();var f=e.target;var bulk=f.bulk.checked?"[Bulk / corporate] ":"";
var body="Name: "+f.name.value+"\nEmail: "+f.email.value+"\n\n"+f.message.value;
document.getElementById("ok").style.display="block";
location.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent(bulk+"Piece Out inquiry from "+f.name.value)+"&body="+encodeURIComponent(body)}
document.addEventListener("DOMContentLoaded",function(){var q=new URLSearchParams(location.search).get("order");var m=document.getElementById("msg");if(q&&m){m.value="I'd like to order: "+q+"\nQuantity: 1\nDelivery address: "}});
