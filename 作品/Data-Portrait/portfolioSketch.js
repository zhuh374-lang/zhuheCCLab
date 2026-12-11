//In this data portrait, I use emojis to represent 
//different emotions throughout the week. 
//Each row corresponds to a day, 
//and the eight emojis represent different moments. 

let Amused, bittersweet, distressed, full, happy, lol, nerdy, nice, overwhelmed, sad, touched;
let Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday;
async function setup() {
	createCanvas(600, 600);

	//images
	Amused = await loadImage("image/Data-Portrait/Amused.png");
	bittersweet = await loadImage("image/Data-Portrait/bittersweet.png");
	distressed = await loadImage("image/Data-Portrait/distressed.png");
	full = await loadImage("image/Data-Portrait/full.png");
	happy = await loadImage("image/Data-Portrait/happy.png");
	lol = await loadImage("image/Data-Portrait/lol.png");
	nerdy = await loadImage("image/Data-Portrait/nerdy.png");
	nice = await loadImage("image/Data-Portrait/nice.png");
	overwhelmed = await loadImage("image/Data-Portrait/overwhelmed.png");
	sad = await loadImage("image/Data-Portrait/sad.png");
	touched = await loadImage("image/Data-Portrait/touched.png");

	imageMode(CENTER);
	textAlign(CENTER, CENTER);

	//everyday moods
	Monday = [ happy, nerdy, nice, sad, full, Amused, touched, nice
			  	];
	Tuesday = [ nice, happy, overwhelmed, nerdy, full, sad, lol, touched
			   ];
	Wednesday = [ bittersweet, nice, happy, distressed, full, nerdy, Amused, happy
			   ];
	Thursday = [ nerdy, overwhelmed, nice, touched, full, happy, sad, lol
			   ];
	Friday = [ happy, Amused, nerdy, nice, full, distressed, touched, happy
			   ];
	Saturday = [ nice, lol, happy, full, touched, bittersweet, Amused, nice
			   ];
	Sunday = [ sad, nice, nerdy, happy, full, overwhelmed, touched, nice
			   ];
}

	function draw() {
		background(196, 233, 248);


// Arrange the images
	let a = frameCount * 0.05;
for (let i = 0; i < 8; i++) {
   let x = 120 + i * 60;
   let y = 110 + sin(a + i) * 8;
   image(Monday[i], x, y, 42, 42);
	image(Tuesday[i], x, y + 60, 42, 42);
	image(Wednesday[i], x, y + 120, 42, 42);
	image(Thursday[i], x, y + 180, 42, 42);
	image(Friday[i], x, y + 240, 42, 42);
	image(Saturday[i], x, y + 300, 42, 42);
	image(Sunday[i], x, y + 360, 42, 42);
}

//week
	fill(40);
	textSize(12);
	text("Monday", 50, 110);
	text("Tuesday", 50, 170);
	text("Wednesday", 50, 230);
	text("Thursday", 50, 290);
	text("Friday", 50, 350);
	text("Saturday", 50, 410);
	text("Sunday", 50, 470);
}
