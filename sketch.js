let x = 100;
let y = 30;
let xspeed = 6;
let yspeed = 5;
let ballSize = 50;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(0);

 
  noStroke();
  fill(100, 100, 100, 80);
  ellipse(x + 10, height - 30, ballSize * 0.8, ballSize * 0.3);

  
  fill(0, 150, 255);
  ellipse(x, y, ballSize);


  x += xspeed;
  y += yspeed;

  
  if (x > width - ballSize/2 || x < ballSize/2) {
    xspeed *= -1;
  }
  if (y > height - ballSize/2 || y < ballSize/2) {
    yspeed *= -1;
  }
}
