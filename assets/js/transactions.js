$(function(){
  initApp();
  requireLogin();

  function labelTipo(tipo){
    switch(tipo){
      case "deposito": return "Depósito";
      case "retiro": return "Retiro";
      case "envio": return "Envío";
      case "recibida": return "Transferencia recibida";
      case "compra": return "Compra";
      default: return "Movimiento";
    }
  }

  function mostrarUltimosMovimientos(filtro){
    const movimientos = getMovimientos();
    const $ul = $("#movimientosList").empty();
    const $detalle = $("#detalle");

    const filtrados = (filtro === "todos")
      ? movimientos
      : movimientos.filter(m => m.tipo === filtro);

    if(filtrados.length === 0){
      $detalle.html(`<div class="alert alert-info mb-2">No hay movimientos para el filtro seleccionado.</div>`);
      return;
    }

    const last = filtrados[filtrados.length - 1];
    $detalle.html(`
      <div class="alert alert-primary mb-2">
        <strong>Última operación:</strong> ${labelTipo(last.tipo)} - ${money(last.monto)}
        <div class="small-muted">${last.descripcion || ""} • ${last.fecha || ""}</div>
      </div>
    `);

    filtrados.slice().reverse().forEach(m=>{
      $ul.append(`
        <li class="list-group-item">
          <div class="d-flex justify-content-between">
            <strong>${labelTipo(m.tipo)}</strong>
            <span>${money(m.monto)}</span>
          </div>
          <div class="small-muted">${m.descripcion || ""} • ${m.fecha || ""}</div>
        </li>
      `);
    });
  }

  $("#filtroTipo").change(function(){
    mostrarUltimosMovimientos($(this).val());
  });

  $("#btnLimpiar").click(function(){
    localStorage.setItem("movimientos","[]");
    mostrarUltimosMovimientos($("#filtroTipo").val());
  });

  // Mostrar al cargar
  mostrarUltimosMovimientos("todos");
});