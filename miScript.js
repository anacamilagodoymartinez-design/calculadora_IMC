// Clase CalculadoraIMC
class CalculadoraIMC {
    constructor(peso, altura) {
        this.peso = peso;
        this.altura = altura;
    }

   
    calcularIMC() {
        return this.peso / (this.altura * this.altura);
    }

   
    obtenerCategoria(imc) {
        if (imc < 18.5) {
            return {categoria: "Bajo peso", imagen: "images/bajo peso.jpg", color: "#00bcd4"};
        } else if (imc < 25) {
            return {categoria: "Normal", imagen: "images/peso normal.webp", color: "#4caf50"};
        } else if (imc < 30) {
            return {categoria: "Sobrepeso", imagen: "images/sobrepeso.webp", color: "#ff9800"};
        } else {
            return {categoria: "Obesidad", imagen: "images/obesidad.png", color: "#f44336"};
        }
    }
}


document.getElementById('calcular').addEventListener('click', () => {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultadoDiv = document.getElementById('resultado');
    const imagenDiv = document.getElementById('imagen');

   
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoDiv.innerHTML = "Ingresa valores válidos para peso y altura.";
        imagenDiv.innerHTML = "";
        return;
    }

    
    const persona = new CalculadoraIMC(peso, altura);
    const imc = persona.calcularIMC();
    const datos = persona.obtenerCategoria(imc);

   
    resultadoDiv.style.color = datos.color;
    resultadoDiv.innerHTML = `
        Tu IMC es <strong>${imc.toFixed(2)}</strong><br>
        Categoría: <strong>${datos.categoria}</strong>
    `;

    
    imagenDiv.innerHTML = `<img src="${datos.imagen}" alt="${datos.categoria}">`;
});
