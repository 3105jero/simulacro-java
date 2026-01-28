const adminEmail = "admin@ventas.com"; 
const adminPassword = "1234";

function login() 
{ 
const email = document.getElementById("email").value; 
const password = document.getElementById("password").value;

if (email === adminEmail && password === adminPassword) 
    { window.location.href = "admin.html"; 

    } else { 
        localStorage.setItem("loggedUser", email); 
        window.location.href = "cliente.html"; } }