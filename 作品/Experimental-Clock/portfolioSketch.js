// Water Clock
// I originally intended to depict the tree rings, 
//but later I thought maybe the water ripples could also 
//represent it. In the end, I chose the color blue.
// I drew three concepts: a cup of water gradually filling up, 
// rain gradually changing from heavy to light until it stops, 
// and the growth of tree rings. Initially, I started with tree rings, 
// but during the creation process, I found that their shapes were 
// similar to the ripples on the water surface. 
// The ripples seemed to also have the symbolic meaning of 
// representing the passage of time, and I liked blue, 
// so I adjusted the concept. The form remained similar, 
// but the content represented changed, 
// my clock expresses time through expansion and repetition. 
// This process made me think about time being both concrete and abstract: 
// we can measure it and present it in various ways. 
// I referred to the drawing and graphic references of p5js and 
// learned more coding skills to create slightly irregular outlines. 
// I also used ai to help debug some problems in the code.

let water;
let start = 0;
let clickStart = -2000;
let clickX = 0, clickY = 0;

async function setup() {
  createCanvas(600, 600);
  water = await loadImage("image/Experimental-Clock/tree_rings1.png");
  imageMode(CENTER);
  background(230, 244, 250);
  start = millis();
}

function draw() {
  background(230, 244, 250, 80);

  let s = (millis() - start) / 1000;

  if (s >= 48) {
    start = millis();
    s = 0;
    background(230, 244, 250);
    // clear the click shadows from the previous cycle.
    clickStart = -2000;
  }

  let size = s * 10;

  if (size > 0) {
    // Light blue interior. A small amount of transparency is 
	 //retained, so that the mouse drag effect will gradually fade away.
    fill(180, 280, 235, 80);
    stroke(45, 105, 150);
    strokeWeight(5);
    drawRing(300, 300, size, size / 20);

    // Leave a ring every 20 pixels;
    noFill();
    stroke(85, 150, 185);
    strokeWeight(1.5);
    for (let i = 1; i * 20 < size; i = i + 1) {
      drawRing(300, 300, i * 20, i);
    }
  }

  // After clicking, within 1.2 seconds, 
  //the PNG image will enlarge and fade out at the clicked location.
  let t = (millis() - clickStart) / 1000;
  if (t >= 0 && t < 1.2) {
    let shadowSize = map(t, 0, 1.2, 55, 240);
    let shadowAlpha = map(t, 0, 1.2, 100, 0);
    tint(255, shadowAlpha);
    image(water, clickX, clickY, shadowSize, shadowSize);
  }

  // Restore the color and transparency of the image
  tint(255, 255);
  image(water, mouseX, mouseY, 55, 55);
}

function mousePressed() {
  clickX = mouseX;
  clickY = mouseY;
  clickStart = millis();
}

// New learning part: Replace ellipse() with a circle of contour points.
// beginShape() / vertex() / endShape(CLOSE)
// noise() controls the gentle texture and unevenness.
function drawRing(x, y, radius, number) {
  beginShape();
  for (let angle = 0; angle < TWO_PI; angle = angle + 0.05) {
    let wave = sin(angle * 5 + 0.5) * 0.035;
    let rough = (noise(cos(angle) + 2, sin(angle) + 2, number * 0.12) - 0.5) * 0.08;
    let r = radius * (1 + wave + rough);
    vertex(x + cos(angle) * r, y + sin(angle) * r * 1.06);
  }
  endShape(CLOSE);
}