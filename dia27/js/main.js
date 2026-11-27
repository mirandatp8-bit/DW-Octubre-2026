let alumno = {
    Nombre : 'miranda',
    Apellido : 'torres',
    edad : 25,
    curso : 'web',
    mostrarTodo: function() {
        console.log(`Todo: ${this.nombre} ${this.apellido}, Edad: ${this.edad}`);
    }
};

console.log(alumno.nombre);
console.log(alumno.apellido);
console.log(alumno.edad);
console.log(alumno.curso);

let { nombre, apellido, edad, curso } = alumno;
console.log(nombre, apellido, edad, curso);

alumno.mostrarTodo(); 