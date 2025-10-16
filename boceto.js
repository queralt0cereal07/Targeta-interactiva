// Sesión 2 — boceto en blanco
// PASO 4: pega aquí el código de tu sketch exportado desde editor.p5js.org
// (o escribe tu propio setup/draw desde cero).
// Ejemplo mínimo (coméntalo al pegar el tuyo):
/*
function setup(){
  const cont = document.getElementById('contenedor-p5');
  // Si no quieres usar contenedor, basta con createCanvas(600,400);
  const ancho = 600;
  const alto  = 400;
  const lienzo = createCanvas(ancho, alto);
  // lienzo.parent('contenedor-p5'); // usa esta línea si quieres insertar el canvas en el div
  background(240);
}

function draw(){
  ellipse(mouseX, mouseY, 30, 30);
}
*/
let borrarFondo = true //limpia cada frame
let usarColorA = true //alternar colores

function setup() {
  createCanvas(500, 300);
   background(255,200,224); //cambio a rojo
  noStroke(); //sin borde
}

function draw() {
  if(borrarFondo) background(0) //limpia o no
  //elegir color simple A/B
  if(usarColorA){
    fill(250, 140, 200)
  } else {
    fill(255,81,131)
  }
  ellipse(mouseX, mouseY, 60, 60);
}

function mousePressed(){
  usarColorA = !usarColorA
}

function keyPressed(){
  if(key === 'b' || key === 'B'){
    borrarFondo = !borrarFondo
  }
}
