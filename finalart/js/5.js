async function setup() {

    img = await loadImage('../images/pineapple.png');
    bg = await loadImage('../images/receipt.png');

    let cnv = createCanvas(500, 500);

    cnv.parent('canvas-container');

    frameRate(20);

}

function draw() {
    let amplitude = 20;
    let speed = 0.05;
    let y = 75 + sin(frameCount * speed) * amplitude;

    image(bg, 0, 0, 450, 450);
    image(img, 75, y, 300, 300);

}