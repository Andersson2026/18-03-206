const readline = require('readline');

// Clase abstracta
abstract class Transporte {
    protected nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    // Método abstracto
    abstract calcularCosto(distancia: number): number;

    // Método concreto
    mostrarDetalle(distancia: number): void {
        const total = this.calcularCosto(distancia);
        console.log(`\n--- Detalle del viaje ---`);
        console.log(`Transporte: ${this.nombre}`);
        console.log(`Distancia: ${distancia} km`);
        console.log(`Total a pagar: $${total.toFixed(2)}`);
    }
}

// Clase Taxi
class Taxi extends Transporte {
    constructor() {
        super("Taxi");
    }

    calcularCosto(distancia: number): number {
        return distancia * 0.50;
    }
}

// Clase Uber
class Uber extends Transporte {
    constructor() {
        super("Uber");
    }

    calcularCosto(distancia: number): number {
        return distancia * 0.75;
    }
}

// Configuración de readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Interacción con el usuario
rl.question("¿Qué transporte deseas utilizar? (taxi/uber): ", (tipo) => {
    rl.question("¿Cuántos kilómetros vas a recorrer?: ", (km) => {

        const distancia = parseFloat(km);
        let transporte: Transporte;

        if (tipo.toLowerCase() === "taxi") {
            transporte = new Taxi();
        } else if (tipo.toLowerCase() === "uber") {
            transporte = new Uber();
        } else {
            console.log("Tipo de transporte no válido.");
            rl.close();
            return;
        }

        transporte.mostrarDetalle(distancia);
        rl.close();
    });
});