$(function(){
  initApp();
  requireLogin();

  // Animación suave al mostrar saldo
  $("#saldo").hide().text(money(getSaldo())).fadeIn(250);

  function go(nombre, url){
    $("#mensaje").hide().html(`
      <div class="alert alert-info text-center mb-0">Redirigiendo a ${nombre}...</div>
    `).fadeIn(200);

    setTimeout(()=> window.location.href=url, 800);
  }

  $("#btnDepositar").click(function(e){ e.preventDefault(); go("Depósito / Retiro", "deposit.html"); });
  $("#btnEnviar").click(function(e){ e.preventDefault(); go("Enviar Dinero", "sendmoney.html"); });
  $("#btnMovimientos").click(function(e){ e.preventDefault(); go("Últimos Movimientos", "transactions.html"); });

  $("#btnLogout").click(()=> logoutUser());
});