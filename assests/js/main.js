/********************************************************************
 * Proyecto: Figuras con Canvas API 2D- Examen Tema1
 * Autor: Martin 
 * Fecha: 2026
 * Descripción:
 * Aplicación que dibuja múltiples elementos gráficos utilizando
 * más de 30 figuras básicas (rectángulos, arcos, líneas,
 * triángulos y elipses).
 *
 * Elementos:
 * - Balón de fútbol (objeto)
 * - Perro geométrico (animal)
 * - Montañas con nieve (paisaje)
 * - Árboles con semicírculos y elipses (vegetación)
 ********************************************************************/

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

/* ================= PAISAJE ================= */

/* Fondo */
function dibujarFondo() {
    ctx.fillStyle = "#87CEEB";
    ctx.fillRect(0, 0, 600, 450);
}

/* Montañas con nieve */
function dibujarMontanas() {
    ctx.fillStyle = "#556B2F";

    // Montaña 1
    ctx.beginPath();
    ctx.moveTo(50, 300);
    ctx.lineTo(200, 120);
    ctx.lineTo(350, 300);
    ctx.closePath();
    ctx.fill();

    // Nieve
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(200, 160, 40, Math.PI, 2 * Math.PI);
    ctx.fill();

    // Montaña 2
    ctx.fillStyle = "#6B8E23";
    ctx.beginPath();
    ctx.moveTo(250, 300);
    ctx.lineTo(400, 150);
    ctx.lineTo(550, 300);
    ctx.closePath();
    ctx.fill();

    // Nieve 2
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(400, 180, 35, Math.PI, 2 * Math.PI);
    ctx.fill();
}

/* ================= VEGETACIÓN ================= */

function dibujarArbol(x, y) {

    // Tronco (elipse)
    ctx.fillStyle = "#8B4513";
    ctx.beginPath();
    ctx.ellipse(x, y, 15, 40, 0, 0, 2 * Math.PI);
    ctx.fill();

    // Copa (semicírculos)
    ctx.fillStyle = "green";

    ctx.beginPath();
    ctx.arc(x, y - 50, 35, Math.PI, 2 * Math.PI);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x - 25, y - 40, 25, Math.PI, 2 * Math.PI);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x + 25, y - 40, 25, Math.PI, 2 * Math.PI);
    ctx.fill();
}

/* ================= OBJETO ================= */

function dibujarBalon(x, y, colorHexagono, colorPentagono) {

    // ===== CÍRCULO PRINCIPAL =====
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(x, y, 50, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();

    // ===== PENTÁGONO CENTRAL =====
    ctx.fillStyle = colorPentagono;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        let angulo = (Math.PI * 2 / 5) * i - Math.PI / 2;
        let px = x + 20 * Math.cos(angulo);
        let py = y + 20 * Math.sin(angulo);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // ===== 5 PENTÁGONOs ALREDEDOR =====
    for (let j = 0; j < 5; j++) {

        let anguloCentro = (Math.PI * 2 / 5) * j - Math.PI / 2;
        let cx = x + 35 * Math.cos(anguloCentro);
        let cy = y + 35 * Math.sin(anguloCentro);

        ctx.fillStyle = colorHexagono;
        ctx.beginPath();

        for (let i = 0; i < 5; i++) {
            let angulo = (Math.PI * 2 / 5) * i;
            let hx = cx + 10 * Math.cos(angulo);
            let hy = cy + 10 * Math.sin(angulo);
            if (i === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
        }

        ctx.closePath();
        ctx.fill();
    }
}

/* ================= ANIMAL ================= */

function dibujarPerro(x, y) {

    ctx.fillStyle = "#D2B48C";

    // Cuerpo
    ctx.fillRect(x, y, 120, 50);

    // Cabeza
    ctx.beginPath();
    ctx.arc(x + 140, y + 25, 30, 0, 2 * Math.PI);
    ctx.fill();

    // Oreja
    ctx.fillStyle = "#A0522D";
    ctx.beginPath();
    ctx.arc(x + 120, y, 20, 0, Math.PI);
    ctx.fill();

    // Patas
    ctx.fillStyle = "#8B4513";
    ctx.fillRect(x + 10, y + 50, 20, 40);
    ctx.fillRect(x + 80, y + 50, 20, 40);

    // Ojo
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(x + 150, y + 20, 5, 0, 2 * Math.PI);
    ctx.fill();
}

/* ================= EJECUCIÓN ================= */

dibujarFondo();
dibujarMontanas();


dibujarArbol(100, 350);
dibujarArbol(180, 350);


// Balón 1
dibujarBalon(280, 370, "black", "black");

// Segundo balón 
dibujarBalon(400, 370, "red", "red");


dibujarPerro(420, 330);

