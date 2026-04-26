function mostrar(opcion) {
    switch (opcion) {
        case 1:
            ejercicio1();
            break;
        case 2:
            imprimirCentenas();
            break;
        case 3:
            imprimirCentenasRegresivo();
            break;
        case 4:
            mostrarMensaje1();
            break;
        case 5:
            mostrarMensaje2();
            break;
        case 6:
            mostrarMensaje3();
            break;          
        case 7:
            mostrarMensaje4();
            break;
        case 8:
            imprimirTabla3();
            break; 
        case 9:
            imprimirPares();
            break; 
        case 10:
            imprimirLista();
            break;
        case 11:
            imprimirPiramide();
            break; 
        case 12:
            piramideInvertida();
            break;    
    
        default:
            break;
    }
}

function ejercicio1() {
    for (let i = 1; i <= 5; i++) {
        console.log(i);
    }
}
function imprimirCentenas() {
    for (let i = 1200; i < 2400; i += 100) {
        console.log(i);
    }
}
function imprimirCentenasRegresivo() {
    for (let i = 1700; i > 800; i -= 100) {
        console.log(i);
    }
}   
// Inicia en 5, usa operador < 3 veces imprime
function mostrarMensaje1() {
    for (let i = 5; i < 8; i++) {
        console.log("Mensaje 1 (Iteración: " + i + ")");
    }
}

// Inicia en 10, usa operador >= (decremento) 3 veces imprime
function mostrarMensaje2() {
    for (let i = 10; i >= 8; i--) {
        console.log("Mensaje 2 (Iteración: " + i + ")");
    }
}

// Inicia en 0, usa operador < 3 veces imprime
function mostrarMensaje3() {
    for (let i = 0; i < 3; i++) {
        console.log("Mensaje 3 (Iteración: " + i + ")");
    }
}

// Inicia en 8, usa operador > (decremento) 3 veces imprime
function mostrarMensaje4() {
    for (let i = 8; i > 5; i--) {
        console.log("Mensaje 4 (Iteración: " + i + ")");
    }
}

function imprimirTabla3() {
    let tabla = 3;
    for (let i = 1; i <= 10; i++) {
        // Calculamos el resultado en cada vuelta
        let resultado = tabla * i;
        
        // Imprimimos con el formato solicitado: 3x1=3
        console.log(tabla + "x" + i + "=" + resultado);
    }
}

function imprimirPares() {
    for (let i = 2; i <= 20; i += 2) {
        console.log(i);
    }
}

function imprimirLista() {
    for (let i = 1; i <= 10; i ++) {
        
        for (let j = 1; j <= 10; j++) {
            console.log("A" + (i*10) + "-" + j);
        }
    }
}

function imprimirPiramide() {
    // El ciclo exterior maneja el número de cada fila (1 al 9)
    for (let i = 1; i < 10; i++) {
        let fila = ""; // Limpiamos la fila antes de empezar a llenarla

        // El ciclo interior agrega el número 'i' tantas veces como valga 'i'
        for (let j = 0; j < i; j++) {
            fila += i + " "; // Concatenamos el número y un espacio
        }

        // Una vez armada la fila completa, la mostramos en consola
        console.log(fila);
    }
}

function piramideInvertida() {
    // Empezamos en 9, mientras i sea mayor o igual a 1, restamos 1 (i--)
    for (let i = 9; i >= 1; i--) {
        let fila = ""; 

        // El ciclo interior sigue dependiendo de i
        for (let j = 0; j < i; j++) {
            fila += i + " "; 
        }

        console.log(fila);
    }
}