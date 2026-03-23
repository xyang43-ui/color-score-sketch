let W = 1400;
let H = 900;

function setup() {
  const c = createCanvas(W, H);
  c.parent('sketch-holder');
  textFont('Arial');
  noLoop();
}

function draw() {
  background(252, 249, 242);

  drawFrame();
  drawTitleBlock();
  drawExplodedSystem();
  drawCaptionBlock();
}

function drawFrame() {
  stroke(20);
  strokeWeight(1);
  noFill();
  rect(18, 18, width - 36, height - 36);
}

function drawTitleBlock() {
  noStroke();
  fill(20);
  textAlign(LEFT, TOP);
  textSize(18);
  textStyle(BOLD);
  text('EXPLODED DRAWING — COLOR SCORE MACHINE', 48, 48);
  textStyle(NORMAL);
  textSize(13);
  text('Early line sketch of a tabletop color-sensing music device', 48, 74);

  textAlign(RIGHT, TOP);
  text('Project sketch / p5.js prototype page', width - 48, 48);
}

function drawExplodedSystem() {
  const cx = 780;
  const baseY = 650;

  // dashed assembly axis
  stroke(80);
  strokeWeight(1);
  drawingContext.setLineDash([8, 6]);
  line(cx, 170, cx, 760);
  drawingContext.setLineDash([]);

  // top labels
  label('A. Color sensor arm', cx + 170, 170, 'Reads colored dots / lines on each track');
  label('B. Disc with color tracks', cx + 210, 290, 'Circular score containing visual triggers');
  label('C. Turntable platter', cx + 200, 420, 'Supports disc and rotates with motor');
  label('D. Motor + shaft', cx + 185, 535, 'Controls spinning speed');
  label('E. Base body', cx + 210, 670, 'Contains electronics and speaker');
  label('F. Knob', 170, 625, 'User controls BPM / tempo');
  label('G. Speaker', 185, 740, 'Outputs generated sound');

  // SENSOR ARM
  push();
  translate(cx, 180);
  stroke(20);
  strokeWeight(2);
  noFill();
  rect(-120, -18, 240, 36);
  line(70, 18, 140, 58);
  rect(128, 50, 28, 18);
  ellipse(-92, 0, 16, 16);
  smallNote(-175, -35, 'sensor housing');
  pop();

  // connectors
  connector(cx, 198, cx, 248);

  // DISC
  push();
  translate(cx, 300);
  stroke(20);
  strokeWeight(2);
  noFill();
  ellipse(0, 0, 280, 280);
  ellipse(0, 0, 220, 220);
  ellipse(0, 0, 150, 150);
  ellipse(0, 0, 60, 60);

  // dots and lines as line sketch notation
  strokeWeight(2);
  ellipse(0, -108, 8, 8);
  ellipse(85, -68, 8, 8);
  ellipse(-72, 88, 8, 8);
  line(-104, -25, -55, -25);
  line(44, 91, 88, 91);
  line(-20, 0, 18, 0);
  smallNote(-185, -158, 'replaceable acrylic / paper disc');
  pop();

  connector(cx, 440, cx, 486);

  // PLATTER
  push();
  translate(cx, 445);
  stroke(20);
  strokeWeight(2);
  noFill();
  ellipse(0, 0, 230, 230);
  ellipse(0, 0, 26, 26);
  smallNote(-150, -136, 'turntable platter');
  pop();

  connector(cx, 560, cx, 580);

  // MOTOR + SHAFT
  push();
  translate(cx, 550);
  stroke(20);
  strokeWeight(2);
  noFill();
  rect(-60, -26, 120, 52);
  rect(-10, 26, 20, 36);
  line(-30, 0, 30, 0);
  smallNote(-150, -56, 'DC motor');
  pop();

  connector(cx, 612, cx, 645);

  // BASE
  push();
  translate(cx, baseY);
  stroke(20);
  strokeWeight(2);
  noFill();
  rect(-230, -70, 460, 140, 16);
  rect(-36, -102, 72, 32, 8);
  line(-150, 25, 150, 25);
  smallNote(-200, -100, 'wood / plywood / 3D printed body');
  pop();

  // KNOB
  push();
  translate(250, 630);
  stroke(20);
  strokeWeight(2);
  noFill();
  ellipse(0, 0, 76, 76);
  line(0, 0, 0, -26);
  line(30, 0, 80, 0);
  line(38, -8, 80, -8);
  line(38, 8, 80, 8);
  pop();

  // KNOB connector line to base
  stroke(20);
  strokeWeight(1.5);
  line(290, 630, 520, 630);

  // SPEAKER
  push();
  translate(250, 760);
  stroke(20);
  strokeWeight(2);
  noFill();
  rect(-56, -45, 112, 90, 8);
  ellipse(0, 0, 44, 44);
  ellipse(0, 0, 12, 12);
  pop();

  stroke(20);
  strokeWeight(1.5);
  line(306, 760, 550, 760);

  // arrows / notes
  flowArrow(170, 560, 315, 560, 'tempo control');
  flowArrow(170, 712, 315, 712, 'audio out');

  // little mapping diagram
  mappingDiagram(108, 170);
}

function connector(x1, y1, x2, y2) {
  stroke(100);
  strokeWeight(1);
  drawingContext.setLineDash([7, 5]);
  line(x1, y1, x2, y2);
  drawingContext.setLineDash([]);
}

function label(title, x, y, body) {
  noStroke();
  fill(20);
  textAlign(LEFT, TOP);
  textSize(15);
  textStyle(BOLD);
  text(title, x, y);
  textStyle(NORMAL);
  textSize(12);
  text(body, x, y + 20, 210);
}

function smallNote(x, y, txt) {
  noStroke();
  fill(20);
  textAlign(LEFT, TOP);
  textSize(11);
  text(txt, x, y);
}

function flowArrow(x1, y1, x2, y2, txt) {
  stroke(20);
  strokeWeight(1.5);
  line(x1, y1, x2, y2);
  line(x2, y2, x2 - 10, y2 - 6);
  line(x2, y2, x2 - 10, y2 + 6);
  noStroke();
  fill(20);
  textSize(11);
  textAlign(LEFT, BOTTOM);
  text(txt, x1, y1 - 6);
}

function mappingDiagram(x, y) {
  stroke(20);
  strokeWeight(1.5);
  noFill();
  rect(x, y, 300, 170);

  noStroke();
  fill(20);
  textAlign(LEFT, TOP);
  textSize(15);
  textStyle(BOLD);
  text('System mapping', x + 14, y + 12);
  textStyle(NORMAL);
  textSize(12);

  text('1. Colored dots / lines on circular tracks', x + 14, y + 42);
  text('2. Sensor reads color + frequency of marks', x + 14, y + 68);
  text('3. Knob changes rotation speed / BPM', x + 14, y + 94);
  text('4. Speaker plays layered rhythm + melody', x + 14, y + 120);

  stroke(20);
  strokeWeight(1.2);
  line(x + 22, y + 148, x + 250, y + 148);
  line(x + 250, y + 148, x + 240, y + 142);
  line(x + 250, y + 148, x + 240, y + 154);
  noStroke();
  text('drawing becomes composition', x + 14, y + 152);
}

function drawCaptionBlock() {
  const x = 48;
  const y = 800;
  const w = 520;
  const h = 72;

  stroke(20);
  strokeWeight(1);
  noFill();
  rect(x, y, w, h);

  noStroke();
  fill(20);
  textAlign(LEFT, TOP);
  textSize(12);
  text(
    'Scale: tabletop object. Materials considered: acrylic disc, wood or plywood base, metal shaft, plastic knob, sensor module, motor, speaker, and removable paper or acrylic score surface.',
    x + 12,
    y + 12,
    w - 24
  );
}
