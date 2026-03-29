const prompt = require("prompt-sync")({ sigint: true });

// ==================================================
// TRABAJO PRÁCTICO INTEGRADOR
// Sistema de Gestión de Biblioteca
// ==================================================

// ==================================================
// PUNTO 1 - ESTRUCTURA DE DATOS
// Array de libros y array de usuarios
// ==================================================

let libros = [
    { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", anio: 1967, genero: "Novela", disponible: true },
    { id: 2, titulo: "Rayuela", autor: "Julio Cortázar", anio: 1963, genero: "Novela", disponible: true },
    { id: 3, titulo: "El Aleph", autor: "Jorge Luis Borges", anio: 1949, genero: "Cuento", disponible: true },
    { id: 4, titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", anio: 1605, genero: "Novela", disponible: true },
    { id: 5, titulo: "La metamorfosis", autor: "Franz Kafka", anio: 1915, genero: "Novela corta", disponible: true },
    { id: 6, titulo: "Pedro Paramo", autor: "Juan Rulfo", anio: 1955, genero: "Novela", disponible: true },
    { id: 7, titulo: "Ficciones", autor: "Jorge Luis Borges", anio: 1944, genero: "Cuento", disponible: true },
    { id: 8, titulo: "La tregua", autor: "Mario Benedetti", anio: 1960, genero: "Novela", disponible: true },
    { id: 9, titulo: "El tunel", autor: "Ernesto Sabato", anio: 1948, genero: "Novela", disponible: true },
    { id: 10, titulo: "Como agua para chocolate", autor: "Laura Esquivel", anio: 1989, genero: "Novela", disponible: true }
];

let usuarios = [
    { id: 1, nombre: "Ana Lopez", email: "ana@example.com", librosPrestados: [] },
    { id: 2, nombre: "Luis Martinez", email: "luis@example.com", librosPrestados: [] },
    { id: 3, nombre: "Maria Gomez", email: "maria@example.com", librosPrestados: [] },
    { id: 4, nombre: "Carlos Fernandez", email: "carlos@example.com", librosPrestados: [] },
    { id: 5, nombre: "Sofia Ramirez", email: "sofia@example.com", librosPrestados: [] }
];

// ==================================================
// PUNTO 2 - FUNCIONES PARA GESTIONAR LIBROS
// ==================================================

// Función para agregar un libro nuevo al array libros
function agregarLibro() {
    let id = parseInt(prompt("Ingrese el id del libro: "));
    let titulo = prompt("Ingrese el título del libro: ");
    let autor = prompt("Ingrese el autor del libro: ");
    let anio = parseInt(prompt("Ingrese el año de publicación: "));
    let genero = prompt("Ingrese el género del libro: ");

    let nuevoLibro = {
        id: id,
        titulo: titulo,
        autor: autor,
        anio: anio,
        genero: genero,
        disponible: true
    };

    libros.push(nuevoLibro);
    console.log("Libro agregado correctamente.");
}

// Función para buscar un libro por título usando búsqueda lineal
function buscarLibro(tituloBuscado) {
    for (let i = 0; i < libros.length; i++) {
        if (libros[i].titulo.toLowerCase() === tituloBuscado.toLowerCase()) {
            return libros[i];
        }
    }

    return null;
}

// Función para ordenar libros por año usando bubble sort
function ordenarLibros() {
    for (let i = 0; i < libros.length - 1; i++) {
        for (let j = 0; j < libros.length - 1 - i; j++) {
            if (libros[j].anio > libros[j + 1].anio) {
                let auxiliar = libros[j];
                libros[j] = libros[j + 1];
                libros[j + 1] = auxiliar;
            }
        }
    }

    console.log("Libros ordenados por año correctamente.");
}

// Función para borrar un libro por id
function borrarLibro(idBuscado) {
    for (let i = 0; i < libros.length; i++) {
        if (libros[i].id === idBuscado) {
            libros.splice(i, 1);
            console.log("Libro eliminado correctamente.");
            return;
        }
    }

    console.log("No se encontró un libro con ese id.");
}

// ==================================================
// PUNTO 3 - FUNCIONES PARA GESTIONAR USUARIOS
// ==================================================

// Función para registrar un nuevo usuario
function registrarUsuario() {
    let id = parseInt(prompt("Ingrese el id del usuario: "));
    let nombre = prompt("Ingrese el nombre del usuario: ");
    let email = prompt("Ingrese el email del usuario: ");

    let nuevoUsuario = {
        id: id,
        nombre: nombre,
        email: email,
        librosPrestados: []
    };

    usuarios.push(nuevoUsuario);
    console.log("Usuario registrado correctamente.");
}

// Función para mostrar todos los usuarios
function mostrarTodosLosUsuarios() {
    if (usuarios.length === 0) {
        console.log("No hay usuarios registrados.");
        return;
    }

    for (let i = 0; i < usuarios.length; i++) {
        console.log("ID: " + usuarios[i].id);
        console.log("Nombre: " + usuarios[i].nombre);
        console.log("Email: " + usuarios[i].email);
        console.log("Libros prestados: " + usuarios[i].librosPrestados.join(", "));
        console.log("-----------------------------");
    }
}

// Función para buscar un usuario por email
function buscarUsuario(emailBuscado) {
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email.toLowerCase() === emailBuscado.toLowerCase()) {
            return usuarios[i];
        }
    }

    return null;
}

// Función para borrar un usuario por id
function borrarUsuario(idBuscado) {
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].id === idBuscado) {
            usuarios.splice(i, 1);
            console.log("Usuario eliminado correctamente.");
            return;
        }
    }

    console.log("No se encontró un usuario con ese id.");
}

// ==================================================
// PUNTO 4 - GESTIÓN DE PRÉSTAMOS
// ==================================================

// Función para prestar un libro a un usuario
function prestarLibro() {
    let idUsuario = parseInt(prompt("Ingrese el id del usuario: "));
    let idLibro = parseInt(prompt("Ingrese el id del libro a prestar: "));

    let usuarioEncontrado = null;
    let libroEncontrado = null;

    // Buscar usuario
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].id === idUsuario) {
            usuarioEncontrado = usuarios[i];
        }
    }

    // Buscar libro
    for (let i = 0; i < libros.length; i++) {
        if (libros[i].id === idLibro) {
            libroEncontrado = libros[i];
        }
    }

    // Validaciones
    if (usuarioEncontrado === null) {
        console.log("El usuario no existe.");
        return;
    }

    if (libroEncontrado === null) {
        console.log("El libro no existe.");
        return;
    }

    if (libroEncontrado.disponible === false) {
        console.log("El libro no está disponible.");
        return;
    }

    // Prestar libro
    libroEncontrado.disponible = false;
    usuarioEncontrado.librosPrestados.push(idLibro);

    console.log("Préstamo realizado correctamente.");
}

// Función para devolver un libro
function devolverLibro() {
    let idUsuario = parseInt(prompt("Ingrese el id del usuario: "));
    let idLibro = parseInt(prompt("Ingrese el id del libro a devolver: "));

    let usuarioEncontrado = null;
    let libroEncontrado = null;

    // Buscar usuario
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].id === idUsuario) {
            usuarioEncontrado = usuarios[i];
        }
    }

    // Buscar libro
    for (let i = 0; i < libros.length; i++) {
        if (libros[i].id === idLibro) {
            libroEncontrado = libros[i];
        }
    }

    // Validaciones
    if (usuarioEncontrado === null) {
        console.log("El usuario no existe.");
        return;
    }

    if (libroEncontrado === null) {
        console.log("El libro no existe.");
        return;
    }

    // Buscar el libro dentro de librosPrestados del usuario
    let posicionLibroPrestado = -1;

    for (let i = 0; i < usuarioEncontrado.librosPrestados.length; i++) {
        if (usuarioEncontrado.librosPrestados[i] === idLibro) {
            posicionLibroPrestado = i;
        }
    }

    if (posicionLibroPrestado === -1) {
        console.log("Ese usuario no tiene prestado ese libro.");
        return;
    }

    // Devolver libro
    libroEncontrado.disponible = true;
    usuarioEncontrado.librosPrestados.splice(posicionLibroPrestado, 1);

    console.log("Devolución realizada correctamente.");
}

// ==================================================
// PUNTO 5 - REPORTES CON MAP, FILTER Y REDUCE
// ==================================================

function generarReportes() {
    // Total de libros
    let totalLibros = libros.length;

    // Libros prestados
    let librosPrestados = libros.filter(function(libro) {
        return libro.disponible === false;
    });

    // Libros por género
    let generos = libros.map(function(libro) {
        return libro.genero;
    });

    let librosPorGenero = generos.reduce(function(acumulador, generoActual) {
        if (acumulador[generoActual]) {
            acumulador[generoActual]++;
        } else {
            acumulador[generoActual] = 1;
        }
        return acumulador;
    }, {});

    // Libro más antiguo
    let libroMasAntiguo = libros.reduce(function(anterior, actual) {
        if (actual.anio < anterior.anio) {
            return actual;
        } else {
            return anterior;
        }
    });

    // Libro más nuevo
    let libroMasNuevo = libros.reduce(function(anterior, actual) {
        if (actual.anio > anterior.anio) {
            return actual;
        } else {
            return anterior;
        }
    });

    console.log("===== REPORTES DE BIBLIOTECA =====");
    console.log("Total de libros: " + totalLibros);
    console.log("Cantidad de libros prestados: " + librosPrestados.length);
    console.log("Libros por género: ");
    console.log(librosPorGenero);
    console.log("Libro más antiguo: " + libroMasAntiguo.titulo + " (" + libroMasAntiguo.anio + ")");
    console.log("Libro más nuevo: " + libroMasNuevo.titulo + " (" + libroMasNuevo.anio + ")");
}

// ==================================================
// PUNTO 6 - LIBROS CON MÁS DE UNA PALABRA EN EL TÍTULO
// ==================================================

function librosConPalabrasEnTitulo() {
    let titulosValidos = libros.filter(function(libro) {
        let palabras = libro.titulo.trim().split(" ");
        return palabras.length > 1;
    }).map(function(libro) {
        return libro.titulo;
    });

    return titulosValidos;
}

// ==================================================
// PUNTO 7 - ESTADÍSTICAS CON MATH
// ==================================================

function calcularEstadisticas() {
    // Obtener todos los años
    let anios = libros.map(function(libro) {
        return libro.anio;
    });

    // Promedio de años
    let sumaAnios = anios.reduce(function(acumulador, anioActual) {
        return acumulador + anioActual;
    }, 0);

    let promedioAnios = sumaAnios / anios.length;

    // Año más frecuente
    let frecuenciaAnios = {};

    for (let i = 0; i < anios.length; i++) {
        let anioActual = anios[i];

        if (frecuenciaAnios[anioActual]) {
            frecuenciaAnios[anioActual]++;
        } else {
            frecuenciaAnios[anioActual] = 1;
        }
    }

    let anioMasFrecuente = anios[0];
    let mayorFrecuencia = frecuenciaAnios[anioMasFrecuente];

    for (let anio in frecuenciaAnios) {
        if (frecuenciaAnios[anio] > mayorFrecuencia) {
            mayorFrecuencia = frecuenciaAnios[anio];
            anioMasFrecuente = anio;
        }
    }

    // Diferencia entre el libro más viejo y el más nuevo
    let anioMinimo = Math.min(...anios);
    let anioMaximo = Math.max(...anios);
    let diferenciaAnios = anioMaximo - anioMinimo;

    console.log("===== ESTADÍSTICAS =====");
    console.log("Promedio de años de publicación: " + promedioAnios);
    console.log("Año más frecuente: " + anioMasFrecuente);
    console.log("Diferencia entre libro más antiguo y más nuevo: " + diferenciaAnios);
}

// ==================================================
// PUNTO 8 - NORMALIZACIÓN DE DATOS
// ==================================================

function normalizarDatos() {
    // Normalizar libros
    for (let i = 0; i < libros.length; i++) {
        libros[i].titulo = libros[i].titulo.toUpperCase();
        libros[i].autor = libros[i].autor.trim().replace(/\s+/g, " ");
    }

    // Normalizar usuarios
    for (let i = 0; i < usuarios.length; i++) {
        usuarios[i].email = usuarios[i].email.toLowerCase().trim();
    }

    console.log("Datos normalizados correctamente.");
}

// ==================================================
// PUNTO 9 - MENÚ PRINCIPAL CON PROMPT
// ==================================================

function menuPrincipal() {
    let opcion = "";

    while (opcion !== "14") {
        console.log("====================================");
        console.log(" SISTEMA DE GESTIÓN DE BIBLIOTECA ");
        console.log("====================================");
        console.log("1. Agregar libro");
        console.log("2. Buscar libro por título");
        console.log("3. Ordenar libros por año");
        console.log("4. Borrar libro por id");
        console.log("5. Registrar usuario");
        console.log("6. Mostrar todos los usuarios");
        console.log("7. Buscar usuario por email");
        console.log("8. Borrar usuario por id");
        console.log("9. Prestar libro");
        console.log("10. Devolver libro");
        console.log("11. Generar reportes");
        console.log("12. Ver libros con más de una palabra en el título");
        console.log("13. Ver estadísticas y normalizar datos");
        console.log("14. Salir");

        opcion = prompt("Ingrese una opción: ");

        if (opcion === "1" || opcion === "2" || opcion === "3" || opcion === "4" || opcion === "5" || opcion === "6" || opcion === "7" || opcion === "8" || opcion === "9" || opcion === "10" || opcion === "11" || opcion === "12" || opcion === "13" || opcion === "14") {
            switch (opcion) {
                case "1":
                    agregarLibro();
                    break;

                case "2":
                    let tituloBuscado = prompt("Ingrese el título del libro a buscar: ");
                    let libro = buscarLibro(tituloBuscado);

                    if (libro !== null) {
                        console.log("Libro encontrado:");
                        console.log(libro);
                    } else {
                        console.log("No se encontró el libro.");
                    }
                    break;

                case "3":
                    ordenarLibros();
                    console.log(libros);
                    break;

                case "4":
                    let idLibroBorrar = parseInt(prompt("Ingrese el id del libro a borrar: "));
                    borrarLibro(idLibroBorrar);
                    break;

                case "5":
                    registrarUsuario();
                    break;

                case "6":
                    mostrarTodosLosUsuarios();
                    break;

                case "7":
                    let emailBuscado = prompt("Ingrese el email del usuario a buscar: ");
                    let usuario = buscarUsuario(emailBuscado);

                    if (usuario !== null) {
                        console.log("Usuario encontrado:");
                        console.log(usuario);
                    } else {
                        console.log("No se encontró el usuario.");
                    }
                    break;

                case "8":
                    let idUsuarioBorrar = parseInt(prompt("Ingrese el id del usuario a borrar: "));
                    borrarUsuario(idUsuarioBorrar);
                    break;

                case "9":
                    prestarLibro();
                    break;

                case "10":
                    devolverLibro();
                    break;

                case "11":
                    generarReportes();
                    break;

                case "12":
                    console.log("Títulos con más de una palabra:");
                    console.log(librosConPalabrasEnTitulo());
                    break;

                case "13":
                    calcularEstadisticas();
                    normalizarDatos();
                    break;

                case "14":
                    console.log("Saliendo del sistema...");
                    break;

                default:
                    console.log("Opción inválida.");
                    break;
            }
        } else {
            console.log("Debe ingresar una opción válida.");
        }

        console.log("");
    }
}

// ==================================================
// EJECUCIÓN DEL PROGRAMA
// ==================================================

menuPrincipal();