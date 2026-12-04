var socket;

function setup() {
    createCanvas(200, 200);
    background(55);

    socket =  socket.io.connect('http://localhost:3000');
}

function draw() {

    noStroke();
    ellipse(mouseX, mouseY, 20, 20);

}

