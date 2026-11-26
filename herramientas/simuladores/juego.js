/* ===== JUEGO: estrellas por paso =====
   - Cada vez que se abre el simulador, los fallos y el tiempo de ese modo (práctica o ficha) empiezan de cero.
   - Cada paso empieza con 3 estrellas; cada fallo resta una (nunca baja de 0).
   - La puntuación es la suma de las estrellas de los pasos completados.
   Se inserta con herramientas/simuladores/aplicar_juego.py. */
var EST_PASO=3, PEN_LOCK=false, PEN_ULT=null;
upd(function(o){
  o.juego=o.juego||{};
  if(!o.juegoV){o.err={};o.fails={};o.est={};o.modoErr={};o.modoFails={};o.juegoV=1;}
  o.modoErr=o.modoErr||{};o.modoFails=o.modoFails||{};
  Object.keys(o.modoErr).forEach(function(k){if(o.modoErr[k]===MODO){delete o.err[k];delete o.modoErr[k];}});
  Object.keys(o.modoFails).forEach(function(k){if(o.modoFails[k]===MODO){delete o.fails[k];delete o.est[k];delete o.modoFails[k];}});
  o.juego[MODO]={};
  o.reg=o.reg||{};o.reg[MODO]={t:{},f:{},ok:{},ini:""};
  if(MODO==="ficha")o.ficha={};else o.practica={};
});
function estDe(o,modo,k){var j=((o.juego||{})[modo])||{};return Math.max(0,EST_PASO-(j[k]||0));}
function estPaso(k){return estDe(cargar(),MODO,k);}
function puntuable(k){var p=PASOS[k];return !!p&&!(p.ultimo&&MODO==="ficha");}
function maxEst(){var n=0;for(var k=0;k<PASOS.length;k++)if(puntuable(k))n++;return n*EST_PASO;}
function penalizar(){
  if(PEN_LOCK)return; PEN_LOCK=true; setTimeout(function(){PEN_LOCK=false;},0);
  var p=paso, antes=estPaso(p);
  upd(function(o){o.juego=o.juego||{};var j=o.juego[MODO]=o.juego[MODO]||{};j[p]=(j[p]||0)+1;});
  if(antes>0)PEN_ULT={paso:p,t:Date.now()};
}
numEst=function(){
  var o=cargar(), r=((o.reg||{})[MODO])||{}, ok=r.ok||{}, t=0;
  for(var k=0;k<PASOS.length;k++)if(puntuable(k)&&ok[k])t+=estDe(o,MODO,k);
  return t;
};
if(typeof error==="function"){var _juegoError=error;error=function(k){_juegoError.apply(this,arguments);upd(function(o){o.modoErr=o.modoErr||{};o.modoErr[k]=MODO;});penalizar();};}
if(typeof contarError==="function"){var _juegoContar=contarError;contarError=function(k){_juegoContar.apply(this,arguments);upd(function(o){o.modoErr=o.modoErr||{};o.modoErr[k]=MODO;});penalizar();};}
if(typeof regFallo==="function"){var _juegoRegFallo=regFallo;regFallo=function(){_juegoRegFallo.apply(this,arguments);penalizar();};}
var _juegoIntento=intento;
intento=function(clave,ok){_juegoIntento.apply(this,arguments);upd(function(o){o.modoFails=o.modoFails||{};o.modoFails[clave]=MODO;});if(!ok)penalizar();};
var _juegoRender=render;
render=function(){_juegoRender.apply(this,arguments);juegoDecorar();};
function juegoDecorar(){
  try{
    var h2=document.querySelector("#card h2");
    if(h2&&puntuable(paso)){var n=estPaso(paso),s="";for(var i=0;i<EST_PASO;i++)s+=i<n?"⭐":"☆";
      h2.insertAdjacentHTML("beforeend",' <span class="est-paso" title="Estrellas que te quedan en este paso: cada fallo resta una">'+s+'</span>');}
    var e=document.getElementById("est"); if(e)e.textContent="⭐ "+numEst()+" / "+maxEst();
    if(PEN_ULT&&PEN_ULT.paso===paso&&Date.now()-PEN_ULT.t<1500){
      var d=document.createElement("div");d.className="pen-flota";d.textContent="−1 ⭐";document.body.appendChild(d);
      setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},1500);
      var c=document.getElementById("card"); if(c){c.classList.remove("pen-sacude");void c.offsetWidth;c.classList.add("pen-sacude");}
      PEN_ULT=null;
    }
  }catch(x){}
}
document.head.insertAdjacentHTML("beforeend","<style>"+
  ".est-paso{float:right;font-size:22px;letter-spacing:2px;font-weight:400}"+
  ".pen-flota{position:fixed;top:70px;right:18px;background:#c62828;color:#fff;font-weight:800;font-size:24px;border-radius:99px;padding:4px 16px;z-index:60;box-shadow:0 3px 10px rgba(0,0,0,.25);animation:penFlota 1.5s ease-out forwards;pointer-events:none}"+
  "@keyframes penFlota{0%{transform:translateY(-12px);opacity:0}15%{transform:translateY(0);opacity:1}80%{opacity:1}100%{transform:translateY(24px);opacity:0}}"+
  ".pen-sacude .msg.ko,.pen-sacude .op.mal{animation:penSacude .4s}"+
  "@keyframes penSacude{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}"+
  "@media (prefers-reduced-motion:reduce){.pen-flota,.pen-sacude .msg.ko,.pen-sacude .op.mal{animation:none}}"+
  "</style>");
