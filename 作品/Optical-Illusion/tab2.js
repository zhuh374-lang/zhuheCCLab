// function setup() {
// 	createCanvas(600, 600);
// }

// function draw() {
// 	background(250, 245, 235);
// 	noStroke();
// 	push();
// 	translate(300, 300);
// 	fill('pink');
// 	circle(0, 0, 540);
// 	if (mouseIsPressed) {
// 		rotate(frameCount * 0.01);
// 	} else {
// 		rotate(frameCount * 0.09);
// }
// 	const number = 32;
// 	for (let i = 0; i < number; i++) {
// 		for (let j = 0; j < 8; j++) {
// 			const radius = 30 + j * 30;
// 			const angle = 2 * PI * i / number;
// 			const pointX = 0 + cos(angle) * radius;
// 			const pointY = 0 + sin(angle) * radius;
// 			if (i % 2 == 0) {
// 				fill(255);
// 				circle(pointX, pointY, 6 + j * 3);
// 				fill('pink');
// 				circle(pointX, pointY, 2 + j * 2);
// 				 } else {
// 					fill(255);
// 					circle(pointX, pointY, 6 + j * 3);
// 			}
// 		}
// 	}
// 	pop();
// }