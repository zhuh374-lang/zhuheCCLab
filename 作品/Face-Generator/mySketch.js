// Move the mouse to different areas to change the expression.
// Click the mouse to create a small random variation.
// For this project, I drew six facial expressions ranging
// from small, centered features to larger and more 
// dramatic forms. I used mouse position to change the 
// expression and color, and mouse clicks to create small
// random variations. Through this process, I learned that 
// the size, position, and relationship of the eyes, 
// eyebrows, and mouth can strongly change the emotion
// of a face. I used the p5.js Reference to review 
// functions such as random(), mouseX, mouseY, and
// mousePressed(). I also used AI to help me understand 
// and debug the smooth-transition formula and apply it 
// to the facial features and colors, especially the 
// formula that gradually moves a current value toward a
// target value:

// current = current + (target - current) * 0.10;

// I also learned that completely independent random 
// values can make a face look accidental. Setting 
// controlled minimum and maximum values helps the 
// variations remain recognizable and intentional.
	
function setup() {
  createCanvas(400, 400);
  frameRate(30);
  strokeCap(ROUND);
}
	
// Current eye site
	let eyeLX = 160;
	let eyeLY = 195;
	let eyeLW = 75;
	let eyeLH = 58;
	let eyeRX = 240;
	let eyeRY = 195;
	let eyeRW = 75;
	let eyeRH = 58;

// Target eye site
	let targetEyeLX = 160;
	let targetEyeLY = 195;
	let targetEyeLW = 75;
	let targetEyeLH = 58;
	
	let targetEyeRX = 240;
	let targetEyeRY = 195;
	let targetEyeRW = 75;
	let targetEyeRH = 58;

// Current pupil values
	let pupilLX = 182;
	let pupilLY = 198;
	let pupilLW = 25;
	let pupilLH = 35;
	
	let pupilRX = 218;
	let pupilRY = 198;
	let pupilRW = 25;
	let pupilRH = 35;

// Target pupil values
	let targetPupilLX = 182;
	let targetPupilLY = 198;
	let targetPupilLW = 25;
	let targetPupilLH = 35;
	
	let targetPupilRX = 218;
	let targetPupilRY = 198;
	let targetPupilRW = 25;
	let targetPupilRH = 35;

// Delayed pupil positions
	let trail1LX = 182;
	let trail1LY = 198;
	let trail2LX = 182;
	let trail2LY = 198;
	
	let trail1RX = 218;
	let trail1RY = 198;
	let trail2RX = 218;
	let trail2RY = 198;

// Eyebrow values
	let browLY = 145;
	let browRY = 145;
	let browW = 55;
	let browTilt = 0;
	
	let targetBrowLY = 145;
	let targetBrowRY = 145;
	let targetBrowW = 55;
	let targetBrowTilt = 0;
	
// Closed-eye values for Face 6
	let closedEyeW = 0;
	let closedEyeH = 45;
	let targetClosedEyeW = 0;
	let targetClosedEyeH = 45;

// Mouth values
	let mouthY = 250;
	let mouthLineW = 0;
	let mouthBend = 0;
	let mouthOpenW = 18;
	let mouthOpenH = 28;
	
	let targetMouthY = 250;
	let targetMouthLineW = 0;
	let targetMouthBend = 0;
	let targetMouthOpenW = 18;
	let targetMouthOpenH = 28;

// Small random changes made by mousePressed()
	let randomEye = 0;
	let randomPupil = 0;
	let randomBrow = 0;
	let randomMouth = 0;

// Current face color and target face color
	let faceR = 114;
	let faceG = 205;
	let faceB = 70;
	
	let targetFaceR = 114;
	let targetFaceG = 205;
	let targetFaceB = 70;
	
	let smoothSpeed = 0.10;

	function draw() {
// A normal background removes trails from the face and mouth.
	background(255);
// Choose one of the six faces with mouseX and mouseY.
	if (mouseX > 130 && mouseX < 270 && mouseY > 130 && mouseY < 270) {
    faceOne();
	}
	else if (mouseX >= 200 && mouseY < 200) {
	faceTwo();
	}
	else if (mouseX < 200 && mouseY < 200) {
	faceThree();
	} 
	else if (mouseX < 130 && mouseY >= 200) {
	faceFour();
	} 
	else if (mouseX > 270 && mouseY >= 200) {
   faceSix();
	} 
	else {
   faceFive();
	}

// Apply the small random variations created by a mouse click.
	targetEyeLW = targetEyeLW + randomEye;
	targetEyeRW = targetEyeRW - randomEye * 0.5;
	targetPupilLX = targetPupilLX + randomPupil;
	targetPupilRX = targetPupilRX + randomPupil;
	targetBrowLY = targetBrowLY + randomBrow;
	targetBrowRY = targetBrowRY - randomBrow;
	targetMouthLineW = targetMouthLineW + randomMouth;
	targetMouthOpenW = targetMouthOpenW + randomMouth * 0.2;

// Move every current value gradually toward its target value.
	eyeLX = eyeLX + (targetEyeLX - eyeLX) * smoothSpeed;
	eyeLY = eyeLY + (targetEyeLY - eyeLY) * smoothSpeed;
	eyeLW = eyeLW + (targetEyeLW - eyeLW) * smoothSpeed;
	eyeLH = eyeLH + (targetEyeLH - eyeLH) * smoothSpeed;

	eyeRX = eyeRX + (targetEyeRX - eyeRX) * smoothSpeed;
	eyeRY = eyeRY + (targetEyeRY - eyeRY) * smoothSpeed;
	eyeRW = eyeRW + (targetEyeRW - eyeRW) * smoothSpeed;
	eyeRH = eyeRH + (targetEyeRH - eyeRH) * smoothSpeed;

	pupilLX = pupilLX + (targetPupilLX - pupilLX) * smoothSpeed;
	pupilLY = pupilLY + (targetPupilLY - pupilLY) * smoothSpeed;
	pupilLW = pupilLW + (targetPupilLW - pupilLW) * smoothSpeed;
	pupilLH = pupilLH + (targetPupilLH - pupilLH) * smoothSpeed;

	pupilRX = pupilRX + (targetPupilRX - pupilRX) * smoothSpeed;
	pupilRY = pupilRY + (targetPupilRY - pupilRY) * smoothSpeed;
	pupilRW = pupilRW + (targetPupilRW - pupilRW) * smoothSpeed;
	pupilRH = pupilRH + (targetPupilRH - pupilRH) * smoothSpeed;

	browLY = browLY + (targetBrowLY - browLY) * smoothSpeed;
	browRY = browRY + (targetBrowRY - browRY) * smoothSpeed;
	browW = browW + (targetBrowW - browW) * smoothSpeed;
	browTilt = browTilt + (targetBrowTilt - browTilt) * smoothSpeed;

	closedEyeW = closedEyeW + (targetClosedEyeW - closedEyeW) * smoothSpeed;
	closedEyeH = closedEyeH + (targetClosedEyeH - closedEyeH) * smoothSpeed;

	mouthY = mouthY + (targetMouthY - mouthY) * smoothSpeed;
	mouthLineW = mouthLineW + (targetMouthLineW - mouthLineW) * smoothSpeed;
	mouthBend = mouthBend + (targetMouthBend - mouthBend) * smoothSpeed;
	mouthOpenW = mouthOpenW + (targetMouthOpenW - mouthOpenW) * smoothSpeed;
	mouthOpenH = mouthOpenH + (targetMouthOpenH - mouthOpenH) * smoothSpeed;

// The face color changes smoothly with the expression.
	faceR = faceR + (targetFaceR - faceR) * smoothSpeed;
	faceG = faceG + (targetFaceG - faceG) * smoothSpeed;
	faceB = faceB + (targetFaceB - faceB) * smoothSpeed;

	noStroke();
	fill(faceR, faceG, faceB);
	rect(0, 0, 400, 400, 90);

// Eyebrows
	stroke(255);
	strokeWeight(11);
	line(eyeLX - browW / 2,
	browLY - browTilt,
	eyeLX + browW / 2,
	browLY + browTilt );

	line(eyeRX - browW / 2,
	browRY + browTilt,
	eyeRX + browW / 2,
	browRY - browTilt);

// Open eyes
	noStroke();
	fill(255);
	ellipse(eyeLX, eyeLY, eyeLW, eyeLH);
	ellipse(eyeRX, eyeRY, eyeRW, eyeRH);

// Closed eyes gradually appear for Face 6.
	noFill();
	stroke(255);
	strokeWeight(11);
	arc(eyeLX, eyeLY, closedEyeW, closedEyeH, 0, PI);
	arc(eyeRX, eyeRY, closedEyeW, closedEyeH, 0, PI);

// The delayed blue pupils make a trail only inside the eyes.
	noStroke();
	fill(35, 112, 202, 35);
	ellipse(trail2LX, trail2LY, pupilLW, pupilLH);
	ellipse(trail2RX, trail2RY, pupilRW, pupilRH);

	fill(35, 112, 202, 85);
	ellipse(trail1LX, trail1LY, pupilLW, pupilLH);
	ellipse(trail1RX, trail1RY, pupilRW, pupilRH);

	fill(35, 112, 202);
	ellipse(pupilLX, pupilLY, pupilLW, pupilLH);
	ellipse(pupilRX, pupilRY, pupilRW, pupilRH);

// White highlights
	fill(255);
	ellipse(pupilLX + pupilLW * 0.25,
	pupilLY - pupilLH * 0.2,
	pupilLW * 0.25,
	pupilLH * 0.25);
	ellipse(pupilRX + pupilRW * 0.25,
	pupilRY - pupilRH * 0.2,
	pupilRW * 0.25,
	pupilRH * 0.25);

// Mouth: mouthBend changes a straight mouth into a smile or a frown.
	stroke(255);
	strokeWeight(12);
	noFill();
	if (mouthBend > 1) {
	arc(200, mouthY, mouthLineW, mouthBend * 2, 0, PI);
	} 
	else if (mouthBend < -1) {
	arc(200, mouthY, mouthLineW, mouthBend * -2, PI, PI * 2);
	} 
	else {
	line(200 - mouthLineW / 2, mouthY, 200 + mouthLineW / 2, mouthY);
	}

// Open mouth for Face 1 and Face 4.
	noStroke();
	fill(255);
	ellipse(200, mouthY, mouthOpenW, mouthOpenH);

// Update the delayed pupil positions.
	trail2LX = trail2LX + (trail1LX - trail2LX) * 0.10;
	trail2LY = trail2LY + (trail1LY - trail2LY) * 0.10;
	trail2RX = trail2RX + (trail1RX - trail2RX) * 0.10;
	trail2RY = trail2RY + (trail1RY - trail2RY) * 0.10;

	trail1LX = trail1LX + (pupilLX - trail1LX) * 0.18;
	trail1LY = trail1LY + (pupilLY - trail1LY) * 0.18;
	trail1RX = trail1RX + (pupilRX - trail1RX) * 0.18;
	trail1RY = trail1RY + (pupilRY - trail1RY) * 0.18;
}

// Center: Face 1
function faceOne() {
	targetFaceR = 114;
	targetFaceG = 205;
	targetFaceB = 70;

	targetEyeLX = 160;
	targetEyeLY = 195;
	targetEyeLW = 75;
	targetEyeLH = 58;
	targetEyeRX = 240;
	targetEyeRY = 195;
	targetEyeRW = 75;
	targetEyeRH = 58;

	targetPupilLX = 182;
	targetPupilLY = 198;
	targetPupilLW = 25;
	targetPupilLH = 35;
	targetPupilRX = 218;
	targetPupilRY = 198;
	targetPupilRW = 25;
	targetPupilRH = 35;

	targetBrowLY = 145;
	targetBrowRY = 145;
	targetBrowW = 55;
	targetBrowTilt = 0;
	targetClosedEyeW = 0;
	targetClosedEyeH = 45;

	targetMouthY = 250;
	targetMouthLineW = 0;
	targetMouthBend = 0;
	targetMouthOpenW = 18;
	targetMouthOpenH = 28;
}

// Upper right: Face 2
function faceTwo() {
	targetFaceR = 245;
	targetFaceG = 145;
	targetFaceB = 45;

	targetEyeLX = 120;
	targetEyeLY = 195;
	targetEyeLW = 70;
	targetEyeLH = 52;
	targetEyeRX = 278;
	targetEyeRY = 170;
	targetEyeRW = 140;
	targetEyeRH = 110;

	targetPupilLX = 120;
	targetPupilLY = 195;
	targetPupilLW = 25;
	targetPupilLH = 35;
	targetPupilRX = 278;
	targetPupilRY = 170;
	targetPupilRW = 48;
	targetPupilRH = 65;

	targetBrowLY = 140;
	targetBrowRY = 88;
	targetBrowW = 80;
	targetBrowTilt = 0;
	targetClosedEyeW = 0;
	targetClosedEyeH = 45;

	targetMouthY = 292;
	targetMouthLineW = 115;
	targetMouthBend = 0;
	targetMouthOpenW = 0;
	targetMouthOpenH = 0;
}

// Upper left: Face 3
function faceThree() {
	targetFaceR = 246;
	targetFaceG = 205;
	targetFaceB = 65;

	targetEyeLX = 120;
	targetEyeLY = 165;
	targetEyeLW = 140;
	targetEyeLH = 100;
	targetEyeRX = 280;
	targetEyeRY = 165;
	targetEyeRW = 140;
	targetEyeRH = 100;

	targetPupilLX = 120;
	targetPupilLY = 165;
	targetPupilLW = 48;
	targetPupilLH = 65;
	targetPupilRX = 280;
	targetPupilRY = 165;
	targetPupilRW = 48;
	targetPupilRH = 65;

	targetBrowLY = 82;
	targetBrowRY = 82;
	targetBrowW = 88;
	targetBrowTilt = -10;
	targetClosedEyeW = 0;
	targetClosedEyeH = 45;

	targetMouthY = 275;
	targetMouthLineW = 160;
	targetMouthBend = 35;
	targetMouthOpenW = 0;
	targetMouthOpenH = 0;
}

// Lower left: Face 4
function faceFour() {
	targetFaceR = 242;
	targetFaceG = 92;
	targetFaceB = 55;

	targetEyeLX = 120;
	targetEyeLY = 175;
	targetEyeLW = 160;
	targetEyeLH = 140;
	targetEyeRX = 280;
	targetEyeRY = 175;
	targetEyeRW = 160;
	targetEyeRH = 140;

	targetPupilLX = 120;
	targetPupilLY = 175;
	targetPupilLW = 48;
	targetPupilLH = 65;
	targetPupilRX = 280;
	targetPupilRY = 175;
	targetPupilRW = 48;
	targetPupilRH = 65;

	targetBrowLY = 60;
	targetBrowRY = 60;
	targetBrowW = 90;
	targetBrowTilt = -10;
	targetClosedEyeW = 0;
	targetClosedEyeH = 45;

	targetMouthY = 315;
	targetMouthLineW = 0;
	targetMouthBend = 0;
	targetMouthOpenW = 85;
	targetMouthOpenH = 115;
}

// Lower center: Face 5
function faceFive() {
	targetFaceR = 220;
	targetFaceG = 55;
	targetFaceB = 55;

	targetEyeLX = 100;
	targetEyeLY = 185;
	targetEyeLW = 180;
	targetEyeLH = 100;
	targetEyeRX = 300;
	targetEyeRY = 185;
	targetEyeRW = 180;
	targetEyeRH = 100;

	targetPupilLX = 100;
	targetPupilLY = 185;
	targetPupilLW = 60;
	targetPupilLH = 72;
	targetPupilRX = 300;
	targetPupilRY = 185;
	targetPupilRW = 60;
	targetPupilRH = 72;

	targetBrowLY = 60;
	targetBrowRY = 60;
	targetBrowW = 125;
	targetBrowTilt = 28;
	targetClosedEyeW = 0;
	targetClosedEyeH = 45;

	targetMouthY = 330;
	targetMouthLineW = 180;
	targetMouthBend = -38;
	targetMouthOpenW = 0;
	targetMouthOpenH = 0;
}

// Lower right: Face 6
function faceSix() {
	targetFaceR = 145;
	targetFaceG = 115;
	targetFaceB = 205;

	targetEyeLX = 120;
	targetEyeLW = 0;
	targetEyeLH = 0;
	targetEyeRX = 280;
	targetEyeRY = 190;
	targetEyeRW = 0;
	targetEyeRH = 0;

	targetPupilLX = 120;
	targetPupilLY = 190;
	targetPupilLW = 0;
	targetPupilLH = 0;
	targetPupilRX = 280;
	targetPupilRY = 190;
	targetPupilRW = 0;
	targetPupilRH = 0;

	targetBrowLY = 105;
	targetBrowRY = 105;
	targetBrowW = 88;
	targetBrowTilt = 7;
	targetClosedEyeW = 120;
	targetClosedEyeH = 55;

	targetMouthY = 310;
	targetMouthLineW = 90;
	targetMouthBend = 0;
	targetMouthOpenW = 0;
	targetMouthOpenH = 0;
}

// random() inside mousePressed().
function mousePressed() {
	randomEye = random(-6, 6);
	randomPupil = random(-5, 5);
	randomBrow = random(-4, 4);
	randomMouth = random(-8, 8);
}