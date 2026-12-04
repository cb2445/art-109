
// This contains the use of both Scenemanager and P5.play
// Documentation and additional examples of these libraries can be found at:
//https://github.com/mveteanu/p5.SceneManager
//http://molleindustria.github.io/p5.play/


let snda, sndb, sndc;
let wlppr, lock, assist, camera, signal, battery, bluetooth, signalAlt, batteryAlt, bluetoothAlt, returnbtn, prompticn;
let cb_gdiSleep;
let f1;

// global manager object
var mgr;



function preload() {
    // sound should be loaded here so its available for all places.
    snda = loadSound("assets/ame.mp3"); // rain (long)
    sndb = loadSound("assets/iPhoneUnlock.mp3"); // iPhone Unlock (short)
    sndc = loadSound("assets/iPhoneShutter.mp3"); // iPhone Shutter (short)

    wlppr = loadImage("assets/bg.png");
    lock = loadImage("assets/lockScreenBtn.png");
    assist = loadImage("assets/helpScreenBtn.png");    
    camera = loadImage("assets/cameraBtn.png");
    signal = loadImage("assets/signalIcon.png");
    battery = loadImage("assets/batteryIcon.png");
    bluetooth = loadImage("assets/btIcon.png");
    signalAlt = loadImage("assets/signalIconAlt.png");
    batteryAlt = loadImage("assets/batteryIconAlt.png");
    bluetoothAlt = loadImage("assets/btIconAlt.png");
    returnbtn = loadImage("assets/returnBtn.png");
    prompticn = loadImage("assets/promptIcon.png");

    f1 = loadFont('assets/Project Note.otf');
    
}

function setup() {
    createCanvas(1000, 700);

    mgr = new SceneManager();

    // Preload scenes. Preloading is normally optional
    // ... but needed if showNextScene() is used.
    mgr.addScene (splash);// Image Screen
    mgr.addScene (main); //Main
    mgr.addScene (help1); // Help1
    mgr.addScene (help2); // Help2
    mgr.addScene (credits); // Credits
    mgr.showNextScene();

}

function draw()
{
    // DO NOT PUT STUFF IN DRAW LOOP, LEAVE IT SCENEMANAGER
    // passthe current draw function into the SceneManager
    mgr.draw();
}

function mousePressed()
{
   // pass the mousePressed message into the SceneManager
  mgr.mousePressed();
}

