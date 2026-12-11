// Exquisite Corpse - April Zhu and Soyoon Cha
// Soyoon drew the head and legs. I drew the body.
// We took turns drawing directly on the same page.
// We drew a total of two pictures. 
// We coded the different drawings separately.

let character;

async function setup() {
	createCanvas(400, 600);
	character = await loadImage("image/character.png");
	imageMode(CENTER);

	background(122, 148, 69);
	drawLegs(200, 410);
	drawHead(200, 112);
	drawBody(200, 312);
}

function draw() {
	if (mouseIsPressed) {
		for (let i = 0; i < 3; i++) {
			let x = mouseX + random(-50, 50);
			let y = mouseY + random(-50, 50);
			
			drawCharacter(x, y);
		}
	}
}

function drawCharacter(x, y) {
	image(character, x, y, 50, 75);
}

function drawHead(x, y) {
	// Neck, ears and face.
	noStroke();
	fill(255);
	rect(x - 22, y + 20, 44, 110);
	ellipse(x - 92, y - 54, 66, 56);
	ellipse(x + 92, y - 54, 66, 56);
	ellipse(x, y, 266, 98);

	// Eyes and marks inside the ears.
	fill(30);
	ellipse(x - 86, y - 56, 16, 23);
	ellipse(x + 86, y - 56, 18, 22);
	ellipse(x - 64, y, 10, 9);
	ellipse(x + 64, y, 10, 9);

	// Eyelashes.
	stroke(30);
	strokeWeight(1.5);
	line(x - 66, y - 3, x - 69, y - 12);
	line(x - 62, y - 3, x - 60, y - 12);
	line(x + 62, y - 3, x + 59, y - 12);
	line(x + 66, y - 3, x + 69, y - 12);

	// Mouth.
	strokeWeight(2);
	line(x - 7, y + 16, x, y + 22);
	line(x, y + 22, x + 7, y + 16);
}

function drawBody(x, y) {
	// Body and arms.
	noStroke();
	fill(255);
	ellipse(x - 132, y - 20, 98, 30);
	ellipse(x + 132, y - 28, 98, 30);
	ellipse(x, y + 8, 232, 204);
	ellipse(x, y - 83, 84, 78);
	ellipse(x - 53, y - 65, 84, 80);
	ellipse(x + 53, y - 65, 84, 80);
	ellipse(x - 93, y - 30, 74, 80);
	ellipse(x + 93, y - 30, 74, 80);
	ellipse(x - 116, y + 13, 64, 76);
	ellipse(x + 116, y + 13, 64, 76);
	ellipse(x - 106, y + 60, 78, 80);
	ellipse(x + 106, y + 60, 78, 80);
	ellipse(x - 60, y + 86, 94, 64);
	ellipse(x + 60, y + 86, 94, 64);
}

function drawLegs(x, y) {
	// Legs.
	noStroke();
	fill(255);
	rect(x - 101, y - 8, 80, 132);
	rect(x + 21, y - 8, 80, 138);

	// Shoes.
	fill(35);
	ellipse(x - 86, y + 120, 146, 90);
	ellipse(x + 86, y + 127, 146, 90);
}