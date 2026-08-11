const state={screen:"home",balance:0.001572921,hash:20,miner:null};
const miners=[
 {name:"Miner I",price:10,hash:20,sol:.0077},
 {name:"Miner II",price:50,hash:125,sol:.040},
 {name:"Miner III",price:100,hash:300,sol:.090},
 {name:"Miner IV",price:500,hash:1800,sol:.550}
];

const $=s=>document.querySelector(s);
function eur(sol){return (sol*65.14).toFixed(2)}
function nav(){document.querySelectorAll(".bottom button").forEach(b=>b.classList.toggle("active",b.dataset.screen===state.screen))}
function render(){
 nav(); const el=$("#screen");
 if(state.screen==="home") el.innerHTML=home();
 if(state.screen==="miners") el.innerHTML=minersPage();
 if(state.screen==="wallet") el.innerHTML=wallet();
 bind();
}
function home(){
 const m=state.miner;
 return `<div class="screen">
  <div class="toprow"><div class="pill">⚡ Nivel ${m?m.name.replace("Miner ",""):"1"}</div><div class="pill">◎ ${state.balance.toFixed(9)} SOL</div></div>
  <section class="hero"><div class="miner-art">⚙️</div><div class="balance">${state.balance.toFixed(9)} SOL</div><div class="value">≈ $${eur(state.balance)}</div><div class="stat">Hashrate: ${state.hash} GH/s ⚡</div><button class="primary" data-action="boost">⚡ Impulsar</button><div class="small muted" style="margin-top:10px">Generación estimada · no garantizada</div></section>
  <div class="section-title">Tu minería</div>
  <div class="card"><div class="row"><strong>${m?m.name:"Sin minero activo"}</strong><span class="tag">${m?"ACTIVO":"INACTIVO"}</span></div><p class="muted">${m?`${m.hash} GH/s · ${m.sol} SOL/día`:"Compra potencia para activar un minero."}</p></div>
  <div class="section-title">Cómo funciona</div>
  <div class="card"><div class="list-item">1️⃣ Selecciona una potencia</div><div class="list-item">2️⃣ Realiza el pago con USDT en TON</div><div class="list-item">3️⃣ La potencia se activa tras confirmar el pago</div></div>
 </div>`
}
function minersPage(){
 return `<div class="screen"><button class="back">‹ Minería</button><h2>Impulsar</h2><p class="muted">Selecciona una potencia para tu cuenta.</p><div class="grid">${miners.map((m,i)=>`<div class="card miner-card" data-miner="${i}"><div class="iconbox">⚙️</div><div class="row"><strong>${m.name}</strong><span class="tag">${i===2?"POPULAR":""}</span></div><div class="price">${m.price} USDT</div><div class="green">${m.hash} GH/s</div><div class="muted">${m.sol} SOL/día ≈ €${eur(m.sol)}/día</div></div>`).join("")}</div></div>`
}
function wallet(){
 return `<div class="screen"><button class="back">‹ Billetera</button><h2>Saldo de la billetera</h2><div class="card"><div class="muted">SOL</div><div class="wallet-balance">${state.balance.toFixed(9)} SOL</div><div class="value">≈ $${eur(state.balance)}</div><button class="primary" data-action="withdraw">Retirar SOL</button></div>
 <div class="section-title">Dirección de recepción</div><div class="card center"><p class="muted">Conecta tu wallet para realizar un retiro.</p><button class="secondary" data-action="connect">🔗 Conectar wallet</button></div>
 <div class="section-title">Registro de retiro</div><div class="card"><div class="history"><span>0.002 SOL<br><small class="muted">11/08/2026 20:41</small></span><span class="tag">Pendiente</span></div></div></div>`
}
function showModal(content){$("#modal").classList.remove("hidden");$("#modal").innerHTML=`<div class="sheet">${content}</div>`}
function closeModal(){ $("#modal").classList.add("hidden") }
function bind(){
 document.querySelectorAll("[data-screen]").forEach(b=>b.onclick=()=>{state.screen=b.dataset.screen;render()});
 document.querySelectorAll("[data-miner]").forEach(c=>c.onclick=()=>payFlow(miners[+c.dataset.miner]));
 document.querySelectorAll("[data-action=boost]").forEach(b=>b.onclick=()=>{state.screen="miners";render()});
 document.querySelectorAll("[data-action=connect]").forEach(b=>b.onclick=()=>connectDemo());
 document.querySelectorAll("[data-action=withdraw]").forEach(b=>b.onclick=()=>withdrawDemo());
}
function payFlow(m){
 showModal(`<button class="closemodal" onclick="closeModal()">×</button><h2>${m.name}</h2><div class="card"><div class="row"><span>Precio</span><strong>${m.price} USDT</strong></div><div class="row"><span>Red</span><strong>TON</strong></div><div class="row"><span>Potencia</span><strong>${m.hash} GH/s</strong></div><div class="row"><span>Generación estimada</span><strong>${m.sol} SOL/día</strong></div></div><p class="muted">Demo: el siguiente paso no realiza ninguna transferencia real.</p><button class="primary" onclick="demoPayment(${m.price},${m.hash},${m.sol},'${m.name}')">Continuar con pago</button><div class="notice">No envíes fondos reales desde esta demo.</div>`)
}
function demoPayment(price,hash,sol,name){
 showModal(`<button class="closemodal" onclick="closeModal()">×</button><h2>Pago con USDT</h2><p>Importe: <strong>${price} USDT</strong></p><p>Red: <strong>TON</strong></p><div class="address">Dirección receptora de DEMO:<br>UQDQvHCkjxcGafkoU11cw8SZjq9jnGmY_rxHbfLDQIyUhMBf</div><div class="qr">QR<br>DEMO</div><div class="notice">Prototipo: esta pantalla no comprueba ni envía transacciones.</div><button class="primary" onclick="demoConfirmed(${hash},${sol},'${name}')">Simular pago confirmado</button>`)
}
function demoConfirmed(hash,sol,name){
 state.miner={name,hash,sol}; state.hash=hash; closeModal(); state.screen="home"; render();
}
function connectDemo(){
 showModal(`<button class="closemodal" onclick="closeModal()">×</button><h2>Conecta tu wallet</h2><p class="muted center">Demo visual de conexión. No solicita frase semilla ni clave privada.</p><button class="primary" onclick="closeModal()">Abrir Wallet en Telegram</button><div class="grid" style="margin-top:14px"><div class="card center">Tonkeeper</div><div class="card center">Wallet</div></div>`)
}
function withdrawDemo(){
 showModal(`<button class="closemodal" onclick="closeModal()">×</button><h2>Retiro SOL</h2><p>Saldo disponible: <strong>${state.balance.toFixed(9)} SOL</strong></p><input class="input" value="0.00200000" inputmode="decimal"><p class="muted small">Demo: no se realiza ningún retiro real.</p><button class="primary" onclick="requestDemoWithdrawal()">Solicitar retiro</button>`)
}
function requestDemoWithdrawal(){
 showModal(`<div class="center"><div class="success">✓</div><h2>Solicitud de demo recibida</h2><p class="muted">En la versión real, aquí aparecerían las condiciones y el estado del retiro. Esta demo no mueve fondos.</p><button class="primary" onclick="closeModal()">Cerrar</button></div>`)
}
render();