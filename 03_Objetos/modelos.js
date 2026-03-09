const usuario = {
    nombre: "Enrique",
    rol: "Administrador",
    saludar: function() {
        console.log("Hola soy " + this.nombre + " y soy " + this.rol);
    }
};

usuario.saludar();

usuario.usuario = 101;

console.log(usuario);

//6TO EJERCICIO
const coche = {
    marca: "Porsche",
    modelo: "911 GT3 RS",
    encendido: false,

    arrancar: function() {
        this.encendido = true;
        console.log("El coche está encendido");
    }
};

console.log("encendido: ", coche.encendido);

coche.arrancar();

console.log("encendido: ", coche.encendido);
console.log(coche);
