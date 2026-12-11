// Pink triangle variables
let pinkX = 300;
let pinkY = 100;
let pinkSpeedX = 2;
let pinkSpeedY = 2;

// Color-changing triangle variables
let x = 100;
let y = 200;
let speed = 3;
let r = 255;
let g = 0;
let b = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(29, 57, 10);

  // Move pink triangle
  pinkX += pinkSpeedX;
  pinkY += pinkSpeedY;

  // Bounce pink triangle off walls
  if (pinkX > width - 20 || pinkX < 20) {
    pinkSpeedX *= -1;
  }

  if (pinkY > height - 20 || pinkY < 20) {
    pinkSpeedY *= -1;
  }

  // Draw pink triangle
  fill(255, 105, 180);
  triangle(
    pinkX, pinkY - 20,
    pinkX - 20, pinkY + 20,
    pinkX + 20, pinkY + 20
  );

  // Move color-changing triangle
  x += speed;

  // Bounce and change color
  if (x > width - 30 || x < 30) {
    speed *= -1;

    r = random(255);
    g = random(255);
    b = random(255);
  }

  // Change color in middle area
  if (x > 200 && x < 400) {
    fill(0, 255, 0);
  } else {
    fill(r, g, b);
  }

  // Draw moving triangle
  triangle(
    x, y - 30,
    x - 30, y + 30,
    x + 30, y + 30
  );

  // Red triangle bottom-left
  fill(255, 0, 0);
  triangle(
    75, height - 90,
    0, height,
    75, height
  );

  // Dark red triangle
  fill(123, 5, 0);
  triangle(
    75, height - 25,
    0, height,
    75, height
  );
// Tall skinny triangle in the middle
fill(200, 0, 255);
triangle(
  width / 2, 200,      // top point
  width / 2 - 15, 400, // bottom left
  width / 2 + 15, 400  // bottom right
);
  // Yellow triangle bottom-right
  fill(255, 255, 0);
  triangle(
    width - 100, height,
    width, height,
    width, height - 175
  );
// Green triangle bottom-right
  fill(155, 255, 35);
  triangle(
    width - 65, height,
    width, height,
    width, height -50
  );
  // Brown triangle inside yellow
  fill(125, 75, 20);
  triangle(
    width - 25, height,
    width, height,
    width, height - 100
  );

  // Large blue triangle top-right
  fill(0, 0, 255);
  triangle(
    width, 0,
    width, 200,
    width - 150, 0
  );

  // Purple triangle
  fill(128, 0, 128);
  triangle(
    width - 75, 25,
    width - 200, 75,
    width - 75, 150
  );
// maroon triangle
  fill(128, 0, 18);
  triangle(
    width - 275, 5,
    width - 5, 100,
    width - 200, 75
  );
  // Pink triangle inside purple
  fill(233, 20, 185);
  triangle(
    width - 100, 40,
    width - 200, 75,
    width - 75, 100
  );

  // Text
  fill(255, 57, 75);
  textSize(24);
  text("Happy Holidays!", 150, 100);
}