let playerImage, player;
let flatFlower, orangeFlower, pinkFlower, purpleFlower, yellowFlower;
let diamond, meadow, reward;
let flowerPictures;
let diamondFlower;
let diamondReady = false;
let flowers = [];
let sceneNum = 1;


class Player {
	constructor(x, y) {
		this.x = x;
		this.y = y;
	}
	move() {
		this.x = mouseX;
		this.y = mouseY;
		image(playerImage, this.x, this.y, 48, 48);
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
			if (this.x > width) {
				this.x = 0;
			}
			image(this.picture, this.x, this.y, this.size, this.size);
		 }
    }
}	
		
async function setup() {
	createCanvas(600, 400);
	playerImage = await loadImage("player.png");
	orangeFlower = await loadImage("orangeflower.png");
	pinkFlower = await loadImage("pinkflower.png");
	purpleFlower = await loadImage("purpleflower.png");
	diamond = await loadImage("diamond.png");
	meadow = await loadImage("meadow.jpg");
	reward = await loadSound("reward.wav");
	flowerPictures = [orangeFlower, pinkFlower, purpleFlower];
	imageMode(CENTER);
	textAlign(CENTER, CENTER);
	player = new Player(300, 200);
	startOver();
}

function draw() {
	switch (sceneNum) {
			case 1:
            flowerScene();
            break;
			case 2:
            grassScene();
            break;
	}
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
	image(meadow, 300, 200, 600, 400);
	noStroke();
	fill(30, 46, 30);
   rect(230, 341, 140, 40);
   fill(245, 241, 233);
   textSize(16);
   text("Play Again", 300, 361);
}

function mousePressed() {
	if (sceneNum == 1 && mouseX >= 1 && mouseX < width &&
		mouseY >= 0 && mouseY < height) {
	sceneNum = 1;
		} else if (sceneNum == 2 && mouseX >= 230 && mouseX <= 370 &&
				   mouseY >= 341 && mouseY <= 381) {
		startOver();
	}
}

function startOver() {
	sceneNum = 1;
	diamondReady = false;
   flowers = [];
	for (let row = 0; row < 7; row++) {
		for (let col = 0; col < 6; col++) {
			let x = 45 + col * 100 + random(-12, 12);
         let y = 36 + row * 50 + random(-6, 6);
         let picture = flowerPictures[(row + col) % 3];
         flowers.push(new Flower(x, y, picture));
       }
    }
	diamondFlower = random(flowers);
}