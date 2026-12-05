async function setup() {
    createCanvas(500, 500);
    // background(240);

    img = await loadImage('../images/apple.png');
    bg = await loadImage('../images/receipt.png');

    canvas.parent(canvas-div);
}

function draw(){
    image(bg, 0, 0, 400, 400);
    image(img, 50, 50, 300, 300);

}