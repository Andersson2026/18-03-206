import * as readline from "readline";

// Clase abstracta
abstract class Figura {
    abstract calcularArea(): number;
    abstract calcularPerimetro(): number;
}

// Clase Cuadrado
class Cuadrado extends Figura {
    private lado: number;

    constructor(lado: number) {
        super();
        this.lado = lado;
    }

    calcularArea(): number {
        return this.lado * this.lado;
    }

    calcularPerimetro(): number {
        return 4 * this.lado;
    }
}

// Clase Círculo
class Circulo extends Figura {
    private radio: number;

    constructor(radio: number) {
        super();
        this.radio = radio;
    }

    calcularArea(): number {
        return Math.PI * this.radio * this.radio;
    }

    calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}

// Configuración de readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Interacción
rl.question("¿Qué figura deseas calcular? (cuadrado/circulo): ", (figura) => {
    if (figura.toLowerCase() === "cuadrado") {

        rl.question("Ingresa el lado del cuadrado: ", (ladoInput) => {
            const lado = parseFloat(ladoInput);
            const cuadrado = new Cuadrado(lado);

            console.log("\n--- Resultado ---");
            console.log(`Área: ${cuadrado.calcularArea().toFixed(2)}`);
            console.log(`Perímetro: ${cuadrado.calcularPerimetro().toFixed(2)}`);

            rl.close();
        });

    } else if (figura.toLowerCase() === "circulo") {

        rl.question("Ingresa el radio del círculo: ", (radioInput) => {
            const radio = parseFloat(radioInput);
            const circulo = new Circulo(radio);

            console.log("\n--- Resultado ---");
            console.log(`Área: ${circulo.calcularArea().toFixed(2)}`);
            console.log(`Perímetro: ${circulo.calcularPerimetro().toFixed(2)}`);

            rl.close();
        });

    } else {
        console.log("Figura no válida.");
        rl.close();
    }
});