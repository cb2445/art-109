async function setup() {
    createCanvas(400, 400);
    // background(240);

    img = await loadImage('../images/apple.png');
    bg = await loadImage('../images/receipt.png');

    canvas.parent(canvas-container);

}

function draw(){
    image(bg, 0, 0, 400, 400);
    image(img, 50, 50, 300, 300);

}