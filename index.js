
let registros = [];


const boton = document.getElementById("boton");


boton.addEventListener("click", function () {

    
    let nombre = document.getElementById("input1").value;
    let apellido = document.getElementById("input2").value;
    let edad = document.getElementById("input3").value;
    let domicilio = document.getElementById("input4").value;

    
    let persona = {
        nombre: nombre,
        apellido: apellido,
        edad: edad,
        domicilio: domicilio
    };


    registros.push(persona);

    
    let mensaje = "REGISTROS GUARDADOS:\n\n";

    registros.forEach(function (item, index) {
        mensaje +=
            "Registro " + (index + 1) + "\n" +
            "Nombre: " + item.nombre + "\n" +
            "Apellido: " + item.apellido + "\n" +
            "Edad: " + item.edad + "\n" +
            "Domicilio: " + item.domicilio + "\n\n";
    });

    alert(mensaje);

    
    document.getElementById("input1").value = "";
    document.getElementById("input2").value = "";
    document.getElementById("input3").value = "";
    document.getElementById("input4").value = "";
});