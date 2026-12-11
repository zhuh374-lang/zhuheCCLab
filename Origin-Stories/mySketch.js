let playerImage, player;
let flatFlower, orangeFlower, pinkFlower, purpleFlower, yellowFlower;
let diamond, meadow, reward;
let flowerPictures;
let diamondFlower;
let diamondReady = false;
let flowers = [];
let sceneNum = 1;

let ratio = 1;

class Player {
	constructor(x, y) {
		this.x = x;
		this.y = y;
	}
	move() {
		this.x = mouseX / ratio;
		this.y = mouseY / ratio;
		image(playerImage, this.x, this.y, 20 * ratio, 20 * ratio);
		}
	

collect() {
	 for (let flower of flowers) {
		 if (!flower.picked && dist(this.x, this.y, flower.x, flower.y) < 30) {
			 flower.picked = true;
			  reward.play();
			  }
        }
    }
}

class Flower {
	constructor(x, y, picture) {
		this.x = x;
		this.y = y;
      this.picture = picture;
      this.size = random(92, 110);
      this.picked = false;
	}

	walk() {
		if (!this.picked) {
			this.x = this.x + this.size * 0.014;
			if (this.x > width / ratio + this.size / 2) {
  			this.x = -this.size / 2;
		}
			image(this.picture, this.x, this.y, this.size, this.size);
		 }
    }
}	
		
async function setup() {
	// 600, 400
	ratio = windowHeight / 400;
	createCanvas(windowWidth, windowHeight);
	playerImage = await loadImage("Origin-Stories/player.png");
	orangeFlower = await loadImage("Origin-Stories/orangeflower.png");
	pinkFlower = await loadImage("Origin-Stories/pinkflower.png");
	purpleFlower = await loadImage("Origin-Stories/purpleflower.png");
	diamond = await loadImage("Origin-Stories/diamond.png");
	meadow = await loadImage("Origin-Stories/meadow.jpg");
	reward = await loadSound("Origin-Stories/reward.wav");
	flowerPictures = [orangeFlower, pinkFlower, purpleFlower];
	imageMode(CENTER);
	textAlign(CENTER, CENTER);
	player = new Player(300, 200);
	startOver();
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
	ratio = windowHeight / 400;
}

function draw() {
	push();
	scale(ratio, ratio); // math here, 
	switch (sceneNum) {
			case 1:
            flowerScene();
            break;
			case 2:
            grassScene();
            break;
	}
	pop();
}
			
function flowerScene() {
	background(196, 223, 248);
	player.move();
	noStroke();
	fill(245, 241, 233);
	textSize(15);
	for (let i = 0; i < flowers.length; i++) {
		flowers[i].walk();
	}	
	player.collect();

	if (diamondFlower.picked) {
		image(diamond, diamondFlower.x, diamondFlower.y, 76, 56);
		let d = dist(player.x, player.y, diamondFlower.x, diamondFlower.y);
			if (d >= 30)  {
			diamondReady = true;
			} else if (diamondReady) {
			reward.play();
			sceneNum = 2;
		}
	} 
}

function grassScene() {
  image(
    meadow,
    width / ratio / 2,
    height / ratio / 2,
    width / ratio,
    height / ratio
  );

  fill(245, 241, 233);
  noStroke();
  textSize(16);
  text(
    "Click anywhere to play again",
    width / ratio / 2,
    height / ratio - 30
  );
}

function mousePressed() {
  if (sceneNum == 2) {
    startOver();
  }
}

function startOver() {
  sceneNum = 1;
  diamondReady = false;
  flowers = [];

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col * 70 < width / ratio + 55; col++) {
      let x = col * 70;
      let y = 55 + row * (height / ratio - 115) / 8;
      let picture = flowerPictures[(row + col) % 3];

      flowers.push(new Flower(x, y, picture));
    }
  }

  diamondFlower = random(flowers);
}