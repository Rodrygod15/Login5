let intento = 3;

function Login() {

    let user = document.getElementById("user").value;
    let password = document.getElementById("password").value;

    if (intento > 0) {

        if (user === "Rodrigo" && password === "minecraft") {

            document.getElementById("mensaje").textContent =
            "Bienvenido al sistema";

            document.getElementById("mensaje").style.color =
            "green";

        } else {

            intento--;

            document.getElementById("mensaje").textContent =
            "Usuario o contraseña incorrectos";

            document.getElementById("mensaje").style.color =
            "red";

            document.getElementById("intentos").textContent =
            "Intentos restantes: " + intento;

            if (intento === 0) {

                document.getElementById("mensaje").textContent =
                " Su cuenta a sido bloqueada";

                document.getElementById("button").disabled = true;

            }
        }
    }
}

function showPassword(){

    let password = document.getElementById("password");

    if(password.type === "password"){

        password.type = "text";

    }else{

        password.type = "password";
    }
}
