async function setup() {

    img = await loadImage('../images/apple.png');
    bg = await loadImage('../images/receipt.png');

    let cnv = createCanvas(500,500);

    cnv.parent('canvas-container');

}

function draw(){
    image(bg, 0, 0, 450, 450);
    image(img, 70, 70, 300, 300);

}