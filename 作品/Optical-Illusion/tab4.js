// let circlePattern;
// let squarePattern;

// function setup() {
// 	createCanvas(600, 600, WEBGL);
// 	circlePattern = createGraphics(600, 600);
// 	squarePattern = createGraphics(600, 600);
// }

// function drawSquarePattern() {
// 	squarePattern.background(250, 245, 235);
// 	squarePattern.noStroke();
	
// 	for (let i = 0; i < 12; i++) {
// 		for (let j = 0; j < 12; j++) {
// 			if ((i + j) % 2 == 0) {
// 				squarePattern.fill(240, 125, 210);
// 				 } else {
// 					squarePattern.fill(190, 250, 45);
// 			}
// 			squarePattern.rect(i * 50, j * 50, 50, 50);
// 		}
// 	}

// 	// Added: black and white dots.
// 	for (let i = 1; i < 12; i++) {
// 		for (let j = 1; j < 12; j++) {
// 			if (i % 2 == 0) {
// 				squarePattern.fill(0);
// 				} else {
// 				squarePattern.fill(255);
// 			}
// 			squarePattern.circle(i * 50, j * 50, 15);
// 		}
// 	}
// }


// function drawCirclePattern() {
// 	circlePattern.background(250, 245, 235);
// 	circlePattern.noStroke();
// 	circlePattern.push();
// 	circlePattern.translate(300, 300);
// 	circlePattern.fill('pink');
// 	circlePattern.circle(0, 0, 540);
// 	if (mouseIsPressed) {
// 		circlePattern.rotate(frameCount * 0.01);
// 	} else {
// 		circlePattern.rotate(frameCount * 0.05);
// }
// 	const number = 32;
// 	for (let i = 0; i < number; i++) {
// 		for (let j = 0; j < 8; j++) {
// 			const radius = 30 + j * 30;
// 			const angle = 2 * PI * i / number;
// 			const pointX = 0 + cos(angle) * radius;
// 			const pointY = 0 + sin(angle) * radius;
// 			if (i % 2 == 0) {
// 				circlePattern.fill(255);
// 				circlePattern.circle(pointX, pointY, 6 + j * 3);
// 				circlePattern.fill('pink');
// 				circlePattern.circle(pointX, pointY, 2 + j * 2);
// 				 } else {
// 					circlePattern.fill(255);
// 					circlePattern.circle(pointX, pointY, 6 + j * 3);
// 			}
// 		}
// 	}
// 	circlePattern.pop();
// }

// //Place them on the 3d figure
// function draw() {
// 	background(250, 245, 235);
// 	noStroke();

// 	const numCols = 6;
// 	const numRows = 6;

// 	for (let i = 0; i < numCols; i++) {
// 		for (let j = 0; j < numRows; j++) {
// 			const gridX = (i - numCols / 2 + 0.5);
// 			const gridY = (j - numRows / 2 + 0.5);
// 			const x = gridX * width / numCols;
// 			const y = gridY * height / numRows;
			
	
// 	drawCirclePattern();
// 	drawSquarePattern();
// 	//circlePattern
// 	push();
// 	translate(-150, 0, 0);
// 	rotateY(frameCount * 0.02);
// 	texture(circlePattern);
// 	sphere(90, 20, 20);
// 	pop();

// 	//squarePattern
// 	push();
// 	translate(150, 0, 0);
// 	rotateX(frameCount * 0.02);
// 	rotateY(frameCount * 0.02);
// 	texture(squarePattern);
// 	box(130, 130, 130);
// 	pop();
// }