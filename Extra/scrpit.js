// --- NAVEGACIÓN ENTRE PANTALLAS (OPTIMIZADA) ---

function ocultarTodasLasPantallas() {
    const pantallas = document.querySelectorAll('.screen-container');
    pantallas.forEach(pantalla => {
        pantalla.style.display = 'none';
    });
}

function mostrarPantalla(idPantalla) {
    ocultarTodasLasPantallas();
    const pantallaAmostrar = document.getElementById(idPantalla);
    if (pantallaAmostrar) {
        pantallaAmostrar.style.display = 'block';
    } else {
        console.error("No existe una pantalla con el ID: " + idPantalla);
    }
}

function volverAlMenu() {
    ocultarTodasLasPantallas();
    document.getElementById('menu-principal').style.display = 'block';
}

function regresarAtras() {
    ocultarTodasLasPantallas();
    document.getElementById('figuras-3d').style.display = 'block';
}

// --- LÓGICA DE TARJETAS (EXPANDIR/CONTRAER) ---

function expandCard(card) {
    card.classList.add('active');
}

function closeCard(event, btn) {
    event.stopPropagation();
    const card = btn.closest('.card');
    card.classList.remove('active');
    
    // Limpiar resultado al cerrar
    const resultDiv = card.querySelector('.result');
    if (resultDiv) resultDiv.innerHTML = '';
}

function stopProp(event) {
    event.stopPropagation();
}

// --- UTILIDADES MATEMÁTICAS ---

// Función para convertir grados a radianes (necesario para Math.tan, Math.sin, etc.)
function toRadians(degrees) {
    return degrees * (Math.PI / 180);
}

// --- LÓGICA MATEMÁTICA ---

function calcularCubo() {
    const lado = parseFloat(document.getElementById('lado-cubo').value);
    if (isNaN(lado)) return alert("Por favor ingresa un número válido");
    
    const volumen = Math.pow(lado, 3);
    const AreaTotalCubo = 6 * Math.pow(lado, 2);
    
    document.getElementById('res-cubo').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumen.toFixed(2)} cm³ <br> 
         Área Total: ${AreaTotalCubo.toFixed(2)} cm²`;
}

function calcularEsfera() {
    const radio = parseFloat(document.getElementById('radio-esfera').value);
    if (isNaN(radio)) return alert("Por favor ingresa un número válido");
    
    const volumen = (4 / 3) * Math.PI * Math.pow(radio, 3);
    const AreaEsfera = 4 * Math.PI * Math.pow(radio, 2);
    
    document.getElementById('res-esfera').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumen.toFixed(2)} cm³ <br>
         Área Total: ${AreaEsfera.toFixed(2)} cm²`;
}

function calcularCilindro() {
    const radio = parseFloat(document.getElementById('radio-cilindro').value);
    const altura = parseFloat(document.getElementById('altura-cilindro').value);
    if (isNaN(radio) || isNaN(altura)) return alert("Ingresa valores válidos");
    
    const AreaBase = Math.PI * Math.pow(radio, 2);
    const volumen = AreaBase * altura;
    const AreaLateral = 2 * Math.PI * radio * altura;
    const AreaTotal = AreaLateral + (2 * AreaBase);
    
    document.getElementById('res-cilindro').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumen.toFixed(2)} cm³ <br> 
         Área Total: ${AreaTotal.toFixed(2)} cm²`;
}

// --- PRISMAS ---

function calcularPrismaTriangular() {
    const base = parseFloat(document.getElementById('lado-prisma-triangular').value);
    const alturaBase = parseFloat(document.getElementById('altura-base-prisma-triangular').value);
    const alturaPrisma = parseFloat(document.getElementById('altura-prisma-triangular').value);
    
    if (isNaN(base) || isNaN(alturaBase) || isNaN(alturaPrisma)) return alert("Ingresa valores válidos");
    
    // Corregido: Asumiendo triángulo equilátero para el perímetro
    const areaBase = (base * alturaBase) / 2;
    const perimetroBase = base * 3; 
    
    // Corregido: Área Lateral es Perímetro * Altura del Prisma
    const AreaLateral = perimetroBase * alturaPrisma; 
    const AreaTotal = AreaLateral + (2 * areaBase);
    const volumenPrismaTriangular = areaBase * alturaPrisma;
    
    document.getElementById('res-prisma-triangular').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumenPrismaTriangular.toFixed(2)} cm³ <br> 
         Área Total: ${AreaTotal.toFixed(2)} cm²`;
}

function calcularPrismaCuadrangular() {
    const lado = parseFloat(document.getElementById('lado-prisma-cuadrangular').value);
    const altura = parseFloat(document.getElementById('altura-prisma-cuadrangular').value);
    
    if (isNaN(lado) || isNaN(altura)) return alert("Ingresa valores válidos");
    
    // Corregido: Fórmulas de área base y lateral
    const AreaBase = lado * lado; 
    const perimetroBase = lado * 4;
    const AreaLateral = perimetroBase * altura;
    const AreaTotal = AreaLateral + (2 * AreaBase);
    const Volumen = AreaBase * altura;
    
    document.getElementById('res-prisma-cuadrangular').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${Volumen.toFixed(2)} cm³ <br> 
         Área Total: ${AreaTotal.toFixed(2)} cm²`;
}

function calcularPrismaPentagonal() {
    const arista = parseFloat(document.getElementById('arista-prisma-pentagonal').value);
    const altura = parseFloat(document.getElementById('altura-prisma-pentagonal').value);
    
    if (isNaN(arista) || isNaN(altura)) return alert("Ingresa valores válidos");
    
    // Corregido: Conversión a radianes
    const apotema = arista / (2 * Math.tan(toRadians(36))); 
    const perimetroBase = arista * 5;
    const areaBase = (perimetroBase * apotema) / 2;
    const AreaLateral = perimetroBase * altura;
    const AreaTotal = AreaLateral + (2 * areaBase);
    const volumenPrismaPentagonal = areaBase * altura;
    
    document.getElementById('res-prisma-pentagonal').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumenPrismaPentagonal.toFixed(2)} cm³ <br> 
         Área Total: ${AreaTotal.toFixed(2)} cm²`;
}

function calcularPrismaHexagonal() {
    const arista = parseFloat(document.getElementById('arista-prisma-hexagonal').value);
    const altura = parseFloat(document.getElementById('altura-prisma-hexagonal').value);
    
    if (isNaN(arista) || isNaN(altura)) return alert("Ingresa valores válidos");
    
    const perimetroBase = arista * 6;
    const apotema = (arista * Math.sqrt(3)) / 2;
    const areaBase = (perimetroBase * apotema) / 2;
    const AreaLateral = perimetroBase * altura;
    const AreaTotal = (2 * areaBase) + AreaLateral;
    const volumenPrismaHexagonal = areaBase * altura;
    
    document.getElementById('res-prisma-hexagonal').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumenPrismaHexagonal.toFixed(2)} cm³ <br> 
         Área Total: ${AreaTotal.toFixed(2)} cm²`;
}

// --- PIRÁMIDES ---

function calcularPiramideTriangular() {
    const ladoBase = parseFloat(document.getElementById('base-piramide-triangular').value);
    const alturaBase = parseFloat(document.getElementById('alturaBase-piramide-triangular').value);
    const alturaPiramide = parseFloat(document.getElementById('altura-piramide-triangular').value);
    
    if (isNaN(ladoBase) || isNaN(alturaBase) || isNaN(alturaPiramide)) return alert("Ingresa valores válidos");
    
    const perimetro = ladoBase * 3;
    const areaBase = (ladoBase * alturaBase) / 2;
    
    // Apotema de la base (asumiendo equilátero)
    const apotemaBase = ladoBase / (2 * Math.sqrt(3));
    
    // Corregido: Teorema de pitágoras para apotema pirámide (h^2 + ap_base^2)
    const apotemaPiramide = Math.sqrt(Math.pow(apotemaBase, 2) + Math.pow(alturaPiramide, 2));
    
    const areaLateral = (perimetro * apotemaPiramide) / 2;
    const areaTotal = areaLateral + areaBase;
    
    // Corregido: Volumen es (AreaBase * Altura) / 3
    const volumen = (areaBase * alturaPiramide) / 3;
    
    document.getElementById('res-piramide-triangular').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumen.toFixed(2)} cm³ <br> 
         Área Total: ${areaTotal.toFixed(2)} cm²`;
}

function calcularPiramideCuadrangular() {
    const lado = parseFloat(document.getElementById('lado-piramide-cuadrangular').value);
    const altura = parseFloat(document.getElementById('altura-piramide-cuadrangular').value);
    
    if (isNaN(lado) || isNaN(altura)) return alert("Ingresa valores válidos");
    
    const areaBase = Math.pow(lado, 2);
    const perimetro = lado * 4;
    
    // Apotema de la base es la mitad del lado
    const apotemaBase = lado / 2;
    
    // Corregido: Apotema Pirámide
    const apotemaPiramide = Math.sqrt(Math.pow(altura, 2) + Math.pow(apotemaBase, 2));
    
    const areaLateral = (perimetro * apotemaPiramide) / 2;
    const areaTotal = areaLateral + areaBase;
    
    // Corregido: Volumen dividido por 3
    const volumen = (areaBase * altura) / 3;
    
    document.getElementById('res-piramide-cuadrangular').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumen.toFixed(2)} cm³ <br> 
         Área Total: ${areaTotal.toFixed(2)} cm²`;
}

function calcularPiramidePentagonal() {
    const lado = parseFloat(document.getElementById('arista-prisma-pentagonal').value); // Nota: Reusa ID del prisma en HTML
    const altura = parseFloat(document.getElementById('altura-prisma-pentagonal').value);
    
    if (isNaN(lado) || isNaN(altura)) return alert("Ingresa valores válidos");
    
    // Corregido: Conversión a radianes
    const apotemaBase = lado / (2 * Math.tan(toRadians(36)));
    
    // Corregido: Apotema Pirámide
    const apotemaPiramide = Math.sqrt(Math.pow(altura, 2) + Math.pow(apotemaBase, 2));
    
    const perimetro = lado * 5;
    const areaLateral = (perimetro * apotemaPiramide) / 2;
    const areaBase = (perimetro * apotemaBase) / 2;
    
    const areaTotal = areaLateral + areaBase;
    const volumen = (areaBase * altura) / 3;
    
    document.getElementById('res-piramide-pentagonal').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumen.toFixed(2)} cm³ <br> 
         Área Total: ${areaTotal.toFixed(2)} cm²`;
}

function calcularPiramideHexagonal() {
    const lado = parseFloat(document.getElementById('arista-prisma-hexagonal').value);
    const altura = parseFloat(document.getElementById('altura-prisma-hexagonal').value);
    
    if (isNaN(lado) || isNaN(altura)) return alert("Ingresa valores válidos");
    
    const perimetro = lado * 6;
    
    // Corregido: Conversión a radianes (30 grados para hexágono) o fórmula directa
    const apotemaBase = (lado * Math.sqrt(3)) / 2;
    
    // Corregido: Apotema Pirámide (se usa para área lateral, NO la altura de la pirámide)
    const apotemaPiramide = Math.sqrt(Math.pow(altura, 2) + Math.pow(apotemaBase, 2));
    
    const areaLateral = (perimetro * apotemaPiramide) / 2;
    const areaBase = (perimetro * apotemaBase) / 2;
    
    const areaTotal = areaLateral + areaBase;
    
    // Corregido: Volumen es (AreaBase * Altura) / 3
    const volumen = (areaBase * altura) / 3;
    
    document.getElementById('res-piramide-hexagonal').innerHTML =
        `<strong>Resultados:</strong><br>
         Volumen: ${volumen.toFixed(2)} cm³ <br> 
         Área Total: ${areaTotal.toFixed(2)} cm²`;
}

// --- FIGURAS 2D ---

function calcularTriangulo() {
    const base = parseFloat(document.getElementById('base-triangulo').value);
    const altura = parseFloat(document.getElementById('altura-triangulo').value);
    
    if (isNaN(base) || isNaN(altura)) return alert("Ingresa valores válidos");
    
    const areaTriangulo = (base * altura) / 2;
    // Nota: El perímetro asume triángulo equilátero porque faltan datos de los lados
    const perimetroTriangulo = base * 3;
    
    document.getElementById('res-triangulo').innerHTML =
        `<strong>Resultados:</strong><br>
         Área: ${areaTriangulo.toFixed(2)} cm² <br> 
         Perimetro (Aprox. Equilátero): ${perimetroTriangulo.toFixed(2)} cm`;
}

function calcularCuadrado() {
    const lado = parseFloat(document.getElementById('lado-cuadrado').value);
    if (isNaN(lado)) return alert("Ingrese valores válidos");
    
    const areaCuadrado = lado * lado;
    const perimetroCuadrado = lado * 4;
    
    document.getElementById('res-cuadrado').innerHTML =
        `<strong>Resultados:</strong><br>
         Área: ${areaCuadrado.toFixed(2)} cm² <br> 
         Perimetro: ${perimetroCuadrado.toFixed(2)} cm`;
}

function calcularRectangulo() {
    const base = parseFloat(document.getElementById('base-rectangulo').value);
    const altura = parseFloat(document.getElementById('altura-rectangulo').value);
    if (isNaN(base) || isNaN(altura)) return alert("Ingrese valores válidos");
    
    const areaRectangulo = base * altura;
    const perimetroRectangulo = 2 * (base + altura);
    
    document.getElementById('res-rectangulo').innerHTML =
        `<strong>Resultados:</strong><br>
         Área: ${areaRectangulo.toFixed(2)} cm² <br> 
         Perimetro: ${perimetroRectangulo.toFixed(2)} cm`;
}

function calcularRomboide() {
    const base = parseFloat(document.getElementById('base-romboide').value);
    const altura = parseFloat(document.getElementById('altura-romboide').value);
    if (isNaN(base) || isNaN(altura)) return alert("Ingrese valores válidos");
    
    const areaRomboide = base * altura;
    const perimetroRomboide = 2 * (base + altura);
    
    document.getElementById('res-romboide').innerHTML =
        `<strong>Resultados:</strong><br>
         Área: ${areaRomboide.toFixed(2)} cm² <br> 
         Perimetro: ${perimetroRomboide.toFixed(2)} cm`;
}

function calcularRombo() {
    const diagonalMayor = parseFloat(document.getElementById('diagonal-mayor-rombo').value);
    const diagonalMenor = parseFloat(document.getElementById('diagonal-menor-rombo').value);
    const lado = parseFloat(document.getElementById('lado-rombo').value);
    
    if (isNaN(diagonalMayor) || isNaN(diagonalMenor) || isNaN(lado)) return alert("Ingrese valores válidos");
    
    const areaRombo = (diagonalMayor * diagonalMenor) / 2;
    const perimetroRombo = lado * 4;
    
    document.getElementById('res-rombo').innerHTML =
        `<strong>Resultados:</strong><br>
         Área: ${areaRombo.toFixed(2)} cm² <br> 
         Perimetro: ${perimetroRombo.toFixed(2)} cm`;
}

function calcularTrapecio() {
    const baseMayor = parseFloat(document.getElementById('base-mayor-trapecio').value);
    const baseMenor = parseFloat(document.getElementById('base-menor-trapecio').value);
    const altura = parseFloat(document.getElementById('altura-trapecio').value);
    const lado = parseFloat(document.getElementById('lado-lateral-trapecio').value);
    
    if (isNaN(baseMayor) || isNaN(baseMenor) || isNaN(altura) || isNaN(lado)) return alert("Ingrese valores válidos");
    
    const areaTrapecio = ((baseMayor + baseMenor) / 2) * altura;
    // Nota: Asume trapecio isósceles (lados iguales)
    const perimetroTrapecio = baseMayor + baseMenor + (lado * 2);
    
    // Corregido: Ahora muestra la variable 'perimetroTrapecio' correctamente
    document.getElementById('res-trapecio').innerHTML =
        `<strong>Resultados:</strong><br>
         Área: ${areaTrapecio.toFixed(2)} cm² <br> 
         Perimetro: ${perimetroTrapecio.toFixed(2)} cm`;
}

function calcularPRegular() {
    // Nota: Asume Hexágono Regular según la lógica original
    const lado = parseFloat(document.getElementById('lado-poligono-regular').value);
    if (isNaN(lado)) return alert("Ingrese valores válidos");
    
    const apotema = (lado * Math.sqrt(3)) / 2;
    const perimetroPRegular = lado * 6;
    const areaPRegular = (perimetroPRegular * apotema) / 2;
    
    document.getElementById('res-PRegular').innerHTML =
        `<strong>Resultados:</strong><br>
         Área (Hexágono): ${areaPRegular.toFixed(2)} cm² <br> 
         Perimetro: ${perimetroPRegular.toFixed(2)} cm`;
}

function calcularCirculo() {
    const radio = parseFloat(document.getElementById('radio-circulo').value);
    if (isNaN(radio)) return alert("Ingrese valores válidos");
    
    const perimetroCirculo = 2 * Math.PI * radio;
    const areaCirculo = Math.PI * Math.pow(radio, 2);
    
    document.getElementById('res-circulo').innerHTML =
        `<strong>Resultados:</strong><br>
         Área: ${areaCirculo.toFixed(2)} cm² <br> 
         Perimetro: ${perimetroCirculo.toFixed(2)} cm`;
}