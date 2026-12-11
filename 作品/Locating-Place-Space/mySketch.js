/*

My partner’s description made me imagine
a bamboo grove with two stone lions 
and sunlight passing through the leaves. 
I first sketched the scene on paper, 
then recreated it with simple shapes 
in open processing. 
I used the p5.js reference and AI 
to understand push() and pop(), 
and I found controlling the positions 
of the elements challenging.

*/

function setup() {
	createCanvas(400, 400);
	background(226, 235, 210);
	noStroke();

	// light
	blendMode(SCREEN);
	noStroke();

	fill(255, 250, 150, 120);
	triangle(40, 0, 15, 330, 145, 330);
	fill(255, 250, 180, 90);
	triangle(170, 0, 115, 330, 275, 330);
	fill(255, 250, 180, 40);
	triangle(300, 0, 245, 330, 400, 330);

	blendMode(BLEND);

	// Ground
	fill(203, 195, 166);
	rect(0, 285, 400, 115);

	// Bamboo on the left
	push();
	translate(65, 300);
	rotate(-0.12);
	fill(72, 116, 66);
	rect(-6, -310, 12, 310);
	stroke(148, 167, 107);
	strokeWeight(3);
	line(-6, -65, 6, -65);
	line(-6, -130, 6, -130);
	line(-6, -195, 6, -195);
	line(-6, -260, 6, -260);
	noStroke();
	fill(66, 112, 61);
	push();
	translate(0, -195);
	rotate(-0.5);
	ellipse(-25, 0, 65, 13);
	ellipse(28, 10, 65, 13);
	pop();
	pop();

	// Bamboo
	push();
	translate(120, 300);
	rotate(0.18);
	fill(92, 139, 76);
	rect(-5, -320, 10, 320);

	stroke(165, 183, 120);
	strokeWeight(4);
	line(-5, -70, 5, -70);
	line(-5, -140, 5, -140);
	line(-5, -210, 5, -210);
	line(-5, -280, 5, -280);
	noStroke();
	fill(79, 127, 67);
	push();
	translate(0, -140);
	rotate(0.5);
	ellipse(-28, 0, 70, 14);
	ellipse(25, -12, 60, 12);
	pop();
	pop();

	// Middle bamboo
	push();
	translate(205, 300);
	rotate(-0.16);
	fill(61, 105, 60);
	rect(-6, -320, 12, 320);
	stroke(135, 160, 98);
	strokeWeight(3);
	line(-6, -60, 6, -60);
	line(-6, -125, 6, -125);
	line(-6, -190, 6, -190);
	line(-6, -255, 6, -255);
	noStroke();
	fill(54, 100, 55);
	push();
	translate(0, -235);
	rotate(-0.4);
	ellipse(-30, 0, 75, 14);
	ellipse(30, 12, 70, 13);

	pop();
	pop();

	// Bamboo on the right
	push();
	translate(300, 300);
	rotate(0.13);
	fill(102, 145, 80);
	rect(-6, -320, 12, 320);
	stroke(171, 189, 122);
	strokeWeight(3);
	line(-6, -70, 6, -70);
	line(-6, -140, 6, -140);
	line(-6, -210, 6, -210);
	line(-6, -280, 6, -280);
	noStroke();
	fill(74, 120, 62);
	push();
	translate(0, -180);
	rotate(0.4);
	ellipse(-30, 0, 75, 14);
	ellipse(30, -12, 70, 13);
	pop();
	pop();

	// bamboo stalks
	stroke(66, 112, 58);
	strokeWeight(12);
	line(35, 300, 50, 10);
	line(85, 300, 75, 0);
	line(145, 300, 175, 15);
	line(215, 300, 190, 0);
	line(280, 300, 315, 10);
	line(355, 300, 335, 0);

	// bamboo joints
	stroke(145, 165, 95);
	strokeWeight(0);
	line(37, 245, 49, 245);
	line(40, 180, 52, 180);
	line(43, 115, 55, 115);

	line(79, 235, 91, 235);
	line(77, 165, 89, 165);
	line(75, 95, 87, 95);

	line(148, 230, 160, 230);
	line(155, 160, 167, 160);
	line(162, 90, 174, 90);

	line(198, 235, 210, 235);
	line(193, 165, 205, 165);
	line(188, 95, 200, 95);

	line(282, 235, 294, 235);
	line(290, 165, 302, 165);
	line(298, 95, 310, 95);

	line(340, 235, 352, 235);
	line(337, 165, 349, 165);
	line(334, 95, 346, 95);

	// End the drawing group.
	pop();

	// shadows on the ground
	push();
	blendMode(MULTIPLY);
	fill(105, 125, 91, 65);
	translate(200, 345);
	rotate(-0.35);
	ellipse(-130, -15, 65, 15);
	ellipse(-60, 10, 80, 18);
	ellipse(15, -15, 70, 15);
	ellipse(95, 10, 85, 18);
	ellipse(35, 40, 65, 14);
	pop();

	// Patches of sunlight
	fill(249, 237, 186, 130);
	ellipse(45, 310, 40, 12);
	ellipse(205, 325, 50, 15);
	ellipse(345, 365, 45, 12);

	// Left stone lion
	push();
	translate(115, 295);

	// Base and body
	fill(132, 135, 128);
	rect(-38, 34, 76, 16);
	fill(162, 164, 153);
	ellipse(0, 5, 51, 65);

	// Mane
	fill(126, 130, 121);
	circle(0, -34, 59);
	circle(-24, -37, 19);
	circle(24, -37, 19);
	circle(-18, -56, 18);
	circle(18, -56, 18);

	// Face and muzzle
	fill(184, 184, 170);
	ellipse(0, -34, 39, 42);
	fill(204, 201, 184);
	ellipse(0, -23, 28, 17);

	// Eyes and nose
	fill(66, 72, 65);
	circle(-8, -38, 4);
	circle(8, -38, 4);
	ellipse(0, -27, 8, 5);

	// Front legs and paws
	fill(184, 184, 170);
	rect(-20, 0, 13, 32);
	rect(7, 0, 13, 32);
	ellipse(-14, 31, 25, 13);
	ellipse(14, 31, 25, 13);
	pop();

	// Right stone lion
	push();
	translate(285, 295);

	fill(132, 135, 128);
	rect(-38, 34, 76, 16);
	fill(162, 164, 153);
	ellipse(0, 5, 51, 65);

	fill(126, 130, 121);
	circle(0, -34, 59);
	circle(-24, -37, 19);
	circle(24, -37, 19);
	circle(-18, -56, 18);
	circle(18, -56, 18);

	fill(184, 184, 170);
	ellipse(0, -34, 39, 42);
	fill(204, 201, 184);

	fill(66, 72, 65);
	circle(-8, -38, 4);
	circle(8, -38, 4);

	fill(184, 184, 170);
	rect(-20, 0, 13, 32);
	rect(7, 0, 13, 32);
	ellipse(-14, 31, 25, 13);
	ellipse(14, 31, 25, 13);

	pop();

}