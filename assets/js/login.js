$(function(){
  initApp();

  const s = getSession();
  if(s?.loggedIn){
    window.location.href="menu.html";
    return;
  }

  const userOK = "admin@mail.com";
  const passOK = "1234";

  $("#loginForm").submit(function(e){
    e.preventDefault();

    const email = $("#email").val().trim();
    const pass = $("#password").val().trim();

    if(email === userOK && pass === passOK){
      loginUser(email);

      $("#mensaje").html(`<div class="alert alert-success">Login exitoso. Redirigiendo...</div>`);
      setTimeout(()=> window.location.href="menu.html", 1200);
    } else {
      $("#mensaje").html(`<div class="alert alert-danger">Credenciales incorrectas.</div>`);
    }
  });
});