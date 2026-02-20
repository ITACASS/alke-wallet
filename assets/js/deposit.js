$(function(){
  initApp();
  requireLogin();

  function pintarSaldo(){
    $("#saldoActual").text(money(getSaldo()));
  }
  pintarSaldo();

  $("#depositForm").submit(function(e){
    e.preventDefault();

    const tipo = $("#tipoOperacion").val();
    const monto = parseFloat($("#monto").val());
    const saldo = getSaldo();

    if(!monto || monto <= 0){
      $("#alert-container").html(`<div class="alert alert-danger">Monto inválido.</div>`);
      return;
    }

    if(tipo === "retiro" && monto > saldo){
      $("#alert-container").html(`<div class="alert alert-danger">Saldo insuficiente.</div>`);
      return;
    }

    const nuevoSaldo = (tipo === "deposito") ? (saldo + monto) : (saldo - monto);
    setSaldo(nuevoSaldo);

    addMovimiento({
      tipo,
      monto,
      descripcion: tipo === "deposito" ? "Depósito a la cuenta" : "Retiro de fondos",
      fecha: new Date().toLocaleString()
    });

    $("#leyenda").html(`<div class="text-success">Operación realizada: ${tipo} por ${money(monto)}.</div>`);
    $("#alert-container").html(`<div class="alert alert-success">Nuevo saldo: ${money(nuevoSaldo)}. Redirigiendo...</div>`);
    pintarSaldo();

    setTimeout(()=> window.location.href="menu.html", 2000);
  });
});