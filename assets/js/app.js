// assets/js/app.js
function initApp(){
  if(!localStorage.getItem("saldo")) localStorage.setItem("saldo","60000");
  if(!localStorage.getItem("movimientos")) localStorage.setItem("movimientos","[]");
  if(!localStorage.getItem("contactos")) localStorage.setItem("contactos","[]");
}

function getSaldo(){ return parseFloat(localStorage.getItem("saldo")||"0"); }
function setSaldo(n){ localStorage.setItem("saldo", String(n)); }

function getMovimientos(){ return JSON.parse(localStorage.getItem("movimientos")||"[]"); }
function addMovimiento(m){
  const arr = getMovimientos();
  arr.push(m);
  localStorage.setItem("movimientos", JSON.stringify(arr));
}

function getContactos(){ return JSON.parse(localStorage.getItem("contactos")||"[]"); }
function setContactos(arr){ localStorage.setItem("contactos", JSON.stringify(arr)); }

function loginUser(email){
  localStorage.setItem("session", JSON.stringify({loggedIn:true,email}));
}
function getSession(){
  return JSON.parse(localStorage.getItem("session")||"null");
}
function logoutUser(){
  localStorage.removeItem("session");
  window.location.href="index.html";
}
function requireLogin(){
  const s = getSession();
  if(!s?.loggedIn) window.location.href="index.html";
}

// Utilidad: formato $
function money(n){
  return "$" + Number(n).toLocaleString("es-AR", {minimumFractionDigits: 0, maximumFractionDigits: 2});
}