//global variable
  let posX, posY, d;



function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(400, 400);


  posX = width/2;
  posY = height/2;
  d = 100;

}

//
function draw() {
  background(200,200,100,50);
  rectMode(CENTER);
  stroke('pink');
  strokeWeight(5);
  fill(22,222,211,20);

  circle(posX,posY,d);
  fill('green');
  noStroke();

  circle(posX,posY,d/2);
  stroke('red');
  noFill();
  rect(posX,posY,d/4);
  posX += 1;

  //posY += 1;
  //posX = posX+1;

}
