$(function(){
  initApp();
  requireLogin();

  const $saldo = $("#saldoActual");
  const $list = $("#contactList");
  const $btnEnviar = $("#btnEnviar");
  const $alert = $("#alert-container");

  function pintarSaldo(){ $saldo.text(money(getSaldo())); }
  pintarSaldo();

  // seed contactos demo
  if(getContactos().length === 0){
    setContactos([
      {nombre:"John Doe", cbu:"123456789", alias:"john.doe", banco:"ABC Bank"},
      {nombre:"Jane Smith", cbu:"987654321", alias:"jane.smith", banco:"XYZ Bank"},
      {nombre:"Juan Perez", cbu:"1122334455", alias:"juan.p", banco:"Banco Demo"}
    ]);
  }

  let seleccionado = null;

  function renderContactos(filtro=""){
    const term = filtro.trim().toLowerCase();
    const contactos = getContactos();
    $list.empty();

    contactos.forEach(c=>{
      const match = !term || c.nombre.toLowerCase().includes(term) || c.alias.toLowerCase().includes(term);
      if(match){
        $list.append(`
          <li class="list-group-item" data-nombre="${c.nombre}">
            <strong>${c.nombre}</strong><br>
            CBU: ${c.cbu} | Alias: ${c.alias} | Banco: ${c.banco}
          </li>
        `);
      }
    });

    // si el filtro dejó sin items, avisar
    if($list.children().length === 0){
      $list.append(`<li class="list-group-item text-muted">Sin resultados.</li>`);
    }
  }

  renderContactos();

  // Autocompletar básico (sugerencias debajo del input)
  const $input = $("#searchContact");
  const $suggest = $(`<div class="list-group mt-1"></div>`).insertAfter($input).hide();

  function buildSuggestions(){
    const term = $input.val().trim().toLowerCase();
    const contactos = getContactos();
    $suggest.empty();

    if(!term){ $suggest.hide(); return; }

    const sugeridos = contactos
      .filter(c => c.nombre.toLowerCase().includes(term) || c.alias.toLowerCase().includes(term))
      .slice(0,5);

    if(sugeridos.length === 0){ $suggest.hide(); return; }

    sugeridos.forEach(c=>{
      $suggest.append(`
        <button type="button" class="list-group-item list-group-item-action">
          ${c.nombre} <span class="small-muted">(${c.alias})</span>
        </button>
      `);
    });

    $suggest.show();
  }

  $input.on("input", buildSuggestions);

  $suggest.on("click", "button", function(){
    const texto = $(this).text();
    // poner el nombre elegido en el input y filtrar
    const nombreElegido = texto.split("(")[0].trim();
    $input.val(nombreElegido);
    $suggest.hide();
    renderContactos(nombreElegido);
    seleccionado = null;
    $btnEnviar.hide();
  });

  // Buscar (filtra)
  $("#searchForm").submit(function(e){
    e.preventDefault();
    renderContactos($input.val());
    seleccionado = null;
    $btnEnviar.hide();
  });

  $("#btnLimpiarBusqueda").click(function(){
    $input.val("");
    $suggest.hide();
    renderContactos("");
    seleccionado = null;
    $btnEnviar.hide();
  });

  // Seleccionar contacto
  $list.on("click","li",function(){
    if($(this).text().includes("Sin resultados")) return;

    $list.find("li").removeClass("selected");
    $(this).addClass("selected");
    seleccionado = $(this).data("nombre");
    $btnEnviar.fadeIn(150); // jQuery completo
  });

  // Toggle nuevo contacto
  $("#btnAgregarContacto").click(function(){
    $("#alert-contacto").html("");
    $("#nuevoContactoBox").slideDown(200);
  });
  $("#cancelarContacto").click(function(){
    $("#nuevoContactoBox").slideUp(200);
    $("#alert-contacto").html("");
    $("#nombre,#cbu,#alias,#banco").val("");
  });

  function validarContacto(nombre,cbu,alias,banco){
    if(!nombre||!cbu||!alias||!banco) return "Complete todos los campos.";
    if(!/^\d+$/.test(cbu) || cbu.length < 6) return "CBU inválido (solo números, mínimo 6).";
    return null;
  }

  $("#guardarContacto").click(function(){
    const nombre = $("#nombre").val().trim();
    const cbu = $("#cbu").val().trim();
    const alias = $("#alias").val().trim();
    const banco = $("#banco").val().trim();

    const err = validarContacto(nombre,cbu,alias,banco);
    if(err){
      $("#alert-contacto").html(`<div class="alert alert-danger">${err}</div>`);
      return;
    }

    const contactos = getContactos();
    contactos.push({nombre,cbu,alias,banco});
    setContactos(contactos);

    $("#alert-contacto").html(`<div class="alert alert-success">Contacto guardado.</div>`);
    renderContactos($("#searchContact").val());

    setTimeout(()=>{
      $("#nuevoContactoBox").slideUp(200);
      $("#alert-contacto").html("");
      $("#nombre,#cbu,#alias,#banco").val("");
    }, 800);
  });

  // Enviar dinero
  $btnEnviar.click(function(){
    const monto = parseFloat($("#amount").val());
    const saldo = getSaldo();

    if(!seleccionado){
      $alert.html(`<div class="alert alert-warning">Seleccione un contacto.</div>`);
      return;
    }
    if(!monto || monto<=0){
      $alert.html(`<div class="alert alert-danger">Monto inválido.</div>`);
      return;
    }
    if(monto > saldo){
      $alert.html(`<div class="alert alert-danger">Saldo insuficiente.</div>`);
      return;
    }

    const nuevoSaldo = saldo - monto;
    setSaldo(nuevoSaldo);

    addMovimiento({
      tipo:"envio",
      monto,
      descripcion:`Transferencia a: ${seleccionado}`,
      fecha:new Date().toLocaleString()
    });

    $alert.html(`<div class="alert alert-success">Envío OK a <strong>${seleccionado}</strong>. Nuevo saldo: ${money(nuevoSaldo)}. Redirigiendo...</div>`);
    pintarSaldo();

    setTimeout(()=> window.location.href="menu.html", 2000);
  });
});