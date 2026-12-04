
// =============================================================
// =                         BEGIN SCENES                      =
// =============================================================


////////////////////////////// 1 /////////////////
function splash()  {
  let btnevent1 =false; // help btn
  let btnevent2 =false; // camera (enter main) btn
  let btnevent3 =false; // credits btn

  // scene1.setup
  this.setup = function() { // Setup is only called once per scene
    console.log("Welcome.");
    // do all stuff you want to initialize things,
    // as this it need to be called only once.
    outputVolume(.15);  // turn down the volume.
    // 0 is off, and 1 is full volume

  }

  // enter() will be called each time SceneManager switches -> similar to a set of rules before a gate
  // to this scene
  this.enter = function()  { // Enter will trigger with setup in the beginning, but can cotinue being called
    console.log("Take in the air, relax your jaw and shoulders.");
    background("grey");
    textAlign(CENTER);
    textSize(30);
    noStroke();

    // Resets and disables the other scenes and their contents (e.x. Ghosty in Scene 1 will disappear when going back to splash screen)
    // turn off the other scene stuff

    if ( !snda.isPlaying() ) {
      // snda.play();
      snda.loop(); // loops audio
    }

  }


  this.draw = function() {
    image(wlppr, 0, 0, 1000, 700);

    // // TIME DISPLAY ----------------------------------------------
    // var sec = second();
    // var min = minute();
    // var hrs = hour();

    // var mer = hrs < 12 ? "AM":"PM";

    // sec = formatting(sec);
    // min = formatting(min);
    // hrs = formatting (hrs % 12);

    // push();
    //   textSize(50);
    //   fill(255, 255, 255);
    //   textAlign(CENTER, CENTER);
    //     text(hrs + ":" + min + " " + mer, width/2, 110);
    // pop();

    // function formatting(num){

    //   // Convert to int and check 
    //   // if less than 10
    //   if(int(num) < 10) {

    //   // Return the padded number
    //   return "0" + num;
    //   }

    //   // Return the original number if
    //   // padding is not required
    //   return num;
    // }
    // //------------------------------------------------------------
    // // DATE DISPLAY ----------------------------------------------
    // textSize(20);
    // fill(255, 255, 255);
    // let date = getDate();
    //   text(date, width/2, 60);
    // //----------------------------------------------------

    textSize(18);
    fill(242, 243, 247);
      text("MIND", 60, 32);
    push();
    textFont(f1);
    textSize(30);
    fill(242, 243, 247, 220);
      text("iPhone Unavailable\n please try again later", width/2, 350)
    pop();

    image(lock, 497, 140, 25, 25);

    image(signal, 850, 2, 40, 40);
    image(bluetooth, 890, 7, 28, 28);
    image(battery, 920, -5, 55, 55);


    image(assist, 70, 610, 48, 48);
    image(camera, 885, 610, 53, 53);



                      // title, lx, ly, btnW, btnH, upcolor, rollcolor, downcolor
  btnevent1 = checkButtonPress("", "Help", 72, 613, 43, 43, color(220,100,100, 0), color(255, 50), color(250, 0));  
  if (btnevent1) { // Help
    btnevent1 = false;
    this.sceneManager.showScene( help1 );
  }
                    // title,lx,ly, btnW, btnH, upcolor, rollcolor, downcolor
  btnevent2 = checkButtonPress("", "Play", 890, 616, 43, 43, color(120,180,100, 0), color(255, 50), color(250, 0));
  if (btnevent2) {   // Main or Next Scene
    btnevent2 = false;
    playshortsound1();
    this.sceneManager.showScene( main );
  }
                      // title,lx,ly, btnW, btnH, upcolor, rollcolor, downcolor
  btnevent3 = checkButtonPress("Credits", "Credits", 470, 600, 80, 50, color(220,100,100, 0), color(255, 50), color(250, 0));  
    if (btnevent3) { // Credits
    btnevent3 = false;
    this.sceneManager.showScene( credits );
  }

  }

  this.mousePressed = function() {
  }

}

///////////////////////  2  ////////////////////////

function main()  {

  let btnevent1 = false;
  let btnevent2 = false;
  // let btnevent3 = false;
  let btnevent4 = false;
  let btnevent5 = false;
  let btnevent6 = false;

  let btneventr = false;
  let btnevento = false;
  let btneventy = false;
  let btneventg = false;
  let btneventcy = false;
  let btneventb = false;
  let btneventp = false;
  let btneventf = false;
  let btneventm = false;
  let btneventbk = false;
  let btneventer = false;

  let currentkey = '1';
  let bgc;

  let prompts = [ // array of memos
  "favorite childhood\nmemory", "most recent haircut day", "first road trip", "first time going\nto a concert",
  "last time you\nembarrassed yourself", "last time you cried", "last time you got angry", "first time getting a pet",
  "first time you\nlost someone", "last time you\nvisited the ER", "first time at\nyour favorite food place", "first day of\n(any) school year",
  "first date", "first arguement\nwith a friend", "favorite trip you've taken", "first time you\ngot scammed", "when you told\nyour most guilty lie",
  "first time you cooked", "first time you bought\nwith your money", "last movie you watched", "first time\nyou were scared", "favorite day\nat school",
  "worst day at school", "last time you\nlied to yourself", "your happiest day", "your worst day", "last time you said bye", "first time meeting\nyour idol",
  "scariest movie you\nwatched", "when you could not\nstop laughing", "your most petty crime", "a moment you\nregret the most", "last time a stranger\ncomplimented you", 
  "something you\ndon't want to remember", "something you cannot forget", "worst breakup", "most traumatizing\nmemory", "first time hearing\nyour favorite song",
  ];

  this.setup = function() {
    console.log("We are at setup for main");

    smooth(); // basically stabilizer for brushes
    
    bgc = color(242, 243, 255); 
    brs = 5;
    k = color(204, 62, 47, 100); // Default Brush Color

  }

  this.enter = function()
  {
    background(242, 243, 255);
    console.log("We are at entering main");

    if ( !snda.isPlaying() ) {
      snda.play(); 
   }
    textAlign(LEFT); // must be in enter, or else after switching scenes text will be aligned differently
    load_prompt();

  }


  this.draw = function() {

    if(mouseIsPressed) {
    if (mouseX > 0 && mouseX < 1000 && 
      mouseY > 75 && mouseY < 570){
      // drawChoice();
      drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
    } 

    }

  //OVERLAY START

    noStroke();
    //CAMERA BORDERS-------------------------------------
    fill(18, 18, 20);
      rect(0, 0, width, 75); // top bar

      rect(240, 590, width, 120); // bottom bar 280, 590, 730, 120 or 0, 590, width, 120
      rect(0, 590, 85, 120); // bottom buffer0
      rect(0, 590, 280, 30); // bottom buffer1
      rect(0, 662, 280, 40); // bottom buffer2
    //---------------------------------------------------

    //Top Border UI Buttons------------------------------

    image(returnbtn, 30, 10, 50, 50); // Return Icon
    image(assist, 920, 10, 50, 50); // Help icon

    //---------------------------------------------------

    //Bottom Border UI Buttons--------------------------

    image(prompticn, 40, 620, 40, 40); // Prompt Icon

    //---------------------------------------------------


    //Capture Button-------------------------------------
    strokeWeight(5);
    stroke(212, 211, 219, 100);
    fill(243, 242, 247);
      ellipse(width/2, 642, 50, 50);
    
    textSize(30);
    noStroke();
    fill(126, 127, 128);
      text('P', 490, 653);
    //---------------------------------------------------

    //Color Selection Bin--------------------------------
    noStroke();
    fill(204, 62, 47); // red
      rect(0, 570, 100, 20);
    fill(230, 148, 46); // orange
      rect(100, 570, 100, 20);
    fill(227, 217, 75); // yellow
      rect(200, 570, 100, 20);
    fill(129, 204, 84); // green
      rect(300, 570, 100, 20);
    fill(77, 211, 214); // cyan
      rect(400, 570, 100, 20);
    fill(67, 68, 217); // blue
      rect(500, 570, 100, 20);
    fill(141, 56, 199); // purple
      rect(600, 570, 100, 20);
    fill(196, 69, 188); // fuschia
      rect(700, 570, 100, 20);
    fill(214, 58, 125); // magenta
      rect(800, 570, 100, 20);
    fill(20, 20, 20); // black
      rect(900, 570, 55, 20);
    fill(242, 243, 255); // eraser (white)
      rect(955, 570, 50, 20);
    
    strokeWeight(5);
    stroke(50);
    line(0, 570, 1000, 570)
    //---------------------------------------------------

    //Brush Size Selection Bin---------------------------

    noStroke();
    fill(212, 211, 219, 100);
      ellipse(830, 635, 10, 10);
      ellipse(868, 635, 15, 15);
      ellipse(910, 635, 20, 20);

    //---------------------------------------------------

    //Misc-----------------------------------------------

    textSize(12);
    fill(244, 207, 49);
      text("-----------------------------", 815, 670);
      text("X to Clear", 740, 668);

      text("----------------------------------", 80, 670);
      text("N to Change", 240, 668);

    //Misc-----------------------------------------------

  //OVERLAY END

  // triggering the clear_print function
  if( keyIsPressed) {
    clear_print();

    new_prompt();
  }



  // title,lx,ly, btnW, btnH, upcolor, rollcolor, downcolor
  btnevent1 = checkButtonPress("", "Return", 35, 15, 40, 40, color(220,100,100, 0), color(100, 100), color(250, 0));  
    if (btnevent1) { // Return
    btnevent1 = false;
    this.sceneManager.showScene( splash );
  }

    // title,lx,ly, btnW, btnH, upcolor, rollcolor, downcolor
  btnevent2 = checkButtonPress("", "Help", 925, 15, 40, 40, color(220,100,100, 0), color(100, 100), color(250, 0));  
    if (btnevent2) { // Help
    btnevent2 = false;
    this.sceneManager.showScene( help2 );
  }

  //   // title,lx,ly, btnW, btnH, upcolor, rollcolor, downcolor
  // btnevent3 = checkButtonPress("", "Capture", 480, 623, 40, 40, color(220,100,100, 0), color(100, 100), color(250, 0));  
  //   if (btnevent3) { // Capture
  //   btnevent3 = false;
  //   // saveFrames('memo-0', 'png', 1, 1);
  // }

  btnevent4 = checkButtonPress("", "Brush Size = 3", 820, 626, 20, 20, color(220,100,100, 0), color(100, 100), color(250, 0));  
    if (btnevent4) { // Change Brush Size: 5
    btnevent4 = false;
    brs = 5;

  }

   btnevent5 = checkButtonPress("", "Brush Size = 15", 856, 624, 23, 23, color(220,100,100, 0), color(100, 100), color(250, 0));  
    if (btnevent5) { // Change Brush Size: 15
    btnevent5 = false;
    brs = 15;
  
  }

   btnevent6 = checkButtonPress("", "Brush Size 25", 898, 622, 25, 25, color(220,100,100, 0), color(100, 100), color(250, 0));  
    if (btnevent6) { // Change Brush Size: 25
    btnevent6 = false;
    brs = 25;
  
  }

// COLOR SELECTION BIN START-----------------------------------------------------------------------------------------------------------
   btneventr = checkButtonPress("", "Color = Red", 24, 580, 50, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventr) { // Change Brush Color: Red
    btneventr = false;
    k = color(204, 62, 47, 100);
  
  }

  btnevento = checkButtonPress("", "Color = Orange", 124, 580, 50, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btnevento) { // Change Brush Color: Orange
    btnevento = false;
    k = color(230, 148, 46, 100);
  
  }

  btneventy = checkButtonPress("", "Color = Yellow", 224, 580, 50, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventy) { // Change Brush Color: Yellow
    btneventy = false;
    k = color(227, 217, 75, 100);
  
  }

  btneventg = checkButtonPress("", "Color = Green", 324, 580, 50, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventg) { // Change Brush Color: Green
    btneventg = false;
    k = color(129, 204, 84, 100);
  
  }

  btneventcy = checkButtonPress("", "Color = Cyan", 424, 580, 50, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventcy) { // Change Brush Color: Cyan
    btneventcy = false;
    k = color(77, 211, 214, 100);
  
  }

  btneventb = checkButtonPress("", "Color = Blue", 524, 580, 50, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventb) { // Change Brush Color: Blue
    btneventb = false;
    k = color(67, 68, 217, 100);
  
  }

  btneventp = checkButtonPress("", "Color = Purple", 624, 580, 50, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventp) { // Change Brush Color: Purple
    btneventp = false;
    k = color(141, 56, 199, 100);
  
  }

  btneventf = checkButtonPress("", "Color = Fuschia", 724, 580, 50, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventf) { // Change Brush Color: Fuschia
    btneventf = false;
    k = color(196, 69, 188, 100);
  
  }

  btneventm = checkButtonPress("", "Color = Magenta", 824, 580, 50, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventm) { // Change Brush Color: Magenta
    btneventm = false;
    k = color(214, 58, 125, 100);
  
  }

  btneventebk = checkButtonPress("", "Color = Black", 910, 580, 33, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventebk) { // Change Brush Color: Black
    btneventebk = false;
    k = color(20, 20, 20, 100);
  
  }

  btneventer = checkButtonPress("", "Color = Clear", 965, 580, 33, 20, color(220,100,100, 0), color(200, 100), color(250, 0));  
    if (btneventer) { // Change Brush Color: Clear
    btneventer = false;
    k = color(242, 243, 255, 100);
  
  }


// COLOR SELECTION BIN END--------------------------------------------------------------------------------------------------------------

  }  //end

  this.mousePressed = function()
  {

  }


  // function drawChoice() {

  // let currentkey = key;

  // switch(currentkey) {
  //   case '1':
  //   // console.log("1");  // red
  //     k = color(204, 62, 47, 100);
  //     drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
  //   break;
  //   case '2':
  //   // console.log("2");  // orange
  //     k = color(230, 148, 46, 100);
  //     drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
  //   break;
  //   case '3':
  //   // console.log("3");  // yellow
  //     k = color(227, 217, 75, 100);
  //     drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
  //   break;
  //   case '4':
  //   // console.log("4");  // green
  //     k = color(129, 204, 84, 100);
  //     drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
  //   break;
  //   case '5':
  //   // console.log("5");  // cyan
  //     k = color(77, 211, 214, 100);
  //     drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
  //   break;
  //   case '6':
  //   // console.log("6");  // blue
  //     k = color(67, 68, 217, 100);
  //     drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
  //   break;
  //   case '7':
  //   // console.log("7");  //purple
  //     k = color(141, 56, 199, 100);
  //     drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
  //   break;
  //   case '8':
  //   // console.log("8");  //fuschia
  //     k = color(196, 69, 188, 100);
  //     drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
  //   break;
  //   case '9':
  //   // console.log("9"); //magenta
  //     k = color(214, 58, 125, 100);
  //     drawline(k, mouseX, mouseY, pmouseX, pmouseY, brs);
  //   break;
  //   case '0':
  //   // console.log("10");  // white eraser
  //     k = bgc;
  //     eraser(k, mouseX, mouseY, 25);
  //   break;
  //   default:            
  //   // console.log("None");  // nothing, it's just pure emptiness
  //   break;
  // }

  // }

  function drawline( k, lx, ly, px, py, brs) {

    drawingContext.shadowBlur = 12;
    drawingContext.shadowColor = color(k);
    strokeWeight(brs);
    stroke(k);
    line(lx, ly, px, py);
    drawingContext.shadowBlur = 0;


  }

  // function eraser( k, lx, ly, sz) {
  //   fill(k);
  //   stroke(k);
  //   ellipse(lx, ly, sz, sz);

  // }

  function load_prompt() {
    noStroke();
    fill(18, 18, 20);
      rect(0, 590, 280, 120);
    textSize(12);
    fill(244, 207, 49);
      text(random(prompts), 85, 640);

  }

  function new_prompt() { // loads new prompt

    if (key == 'n' || key == 'N') {
    noStroke();
    fill(18, 18, 20);
      rect(0, 590, 240, 120);
    textSize(12);
    fill(244, 207, 49);
    let randomprompt = random(prompts);
      text(randomprompt, 85, 640);
    } 

  }

  function clear_print() { // clears canvas or saves canvas

    // these 2 options let you choose between clearing the background
    // and saving the current image as a file.
    if (key == 'x' || key == 'X') { // clear
      fill(242, 243, 255); 
        rect(0, 75, width, 493);
    } else if (key == 'p' || key == 'P') { // save
      playshortsound2();
      saveFrames('memo-0', 'png', 1, 1);
      key = '';  // resets the key so it does not make more than one image.
    } 

  }

  }


////////////////////////////// 3 /////////////////

function help1() {
    let btnevent1 =false; 

    this.setup = function()  {
    console.log("We are at setup for home screen help");
    // access a different scene using the SceneManager

    }

    this.enter = function()
    {
     console.log("We are at entering for home screen help");

    snda.stop(); 

    textAlign(LEFT);
    
    }
 
    this.draw = function() {
      background(227, 226, 218);

      // TIME DISPLAY ----------------------------------------------
      var sec = second();
      var min = minute();
      var hrs = hour();

      var mer = hrs < 12 ? "AM":"PM";

      sec = formatting(sec);
      min = formatting(min);
      hrs = formatting (hrs % 12);

      push();
        textSize(18);
        fill(23, 24, 25);
        textAlign(CENTER, CENTER);
        text(hrs + ":" + min + " " + mer, 73, 22);
      pop();

      function formatting(num){

        // Convert to int and check 
        // if less than 10
        if(int(num) < 10) {

        // Return the padded number
        return "0" + num;
        }

        // Return the original number if
        // padding is not required
        return num;
      }
      //------------------------------------------------------------

      image(bluetoothAlt, 110, 6, 28, 28);
      image(signalAlt, 880, 2, 40, 40);
      image(batteryAlt, 920, -5, 55, 55);
     
      image(returnbtn, 60, 50, 45, 45);
      push();
        fill(186, 184, 171);
        textSize(16);
          text("last updated 5 days ago", 410, 90);
        
        strokeWeight(3);
        stroke(186, 184, 171);
          line(240, 120, 760, 120);
      pop();
      

      push();
        textFont(f1);
        fill(30, 30, 30);
        textSize(32);
        text( "Note 1 to Self" , 100, 200);
        push();
        textSize(19);
          text( "If PHONE EVER ACTS UP:" , 100, 260);
          text( "Kill some time by taking pictures.\nThere's always something to memento.\n\n\nJust remember to TAKE THE PICTURE before you leave the camera,\nor it will be permanently lost." , 100, 300);
        pop();
      pop();
      
 

                              // title,lx,ly, btnW, btnH, upcolor, rollcolor, downcolor
      btnevent1 = checkButtonPress("", "Return", 62, 55, 43, 43, color(220,100,100, 0), color(255, 50), color(250, 0));  
      if (btnevent1) { // Return
        btnevent1 = false;
        this.sceneManager.showScene( splash );
      }

        
    }

}

////////////////////////////// 4 /////////////////

function help2() {
    let btnevent1 =false; 

    this.setup = function()  {
    console.log("We are at setup for main game help");
    // access a different scene using the SceneManager

    }

    this.enter = function()
    {
     console.log("We are at entering for main game help");

    snda.stop(); 

    textAlign(LEFT);
  
    }
 
    this.draw = function() {
      background(227, 226, 218);

      // TIME DISPLAY ----------------------------------------------
      var sec = second();
      var min = minute();
      var hrs = hour();

      var mer = hrs < 12 ? "AM":"PM";

      sec = formatting(sec);
      min = formatting(min);
      hrs = formatting (hrs % 12);

      push();
        textSize(18);
        fill(23, 24, 25);
        textAlign(CENTER, CENTER);
        text(hrs + ":" + min + " " + mer, 73, 22);
      pop();

      function formatting(num){

        // Convert to int and check 
        // if less than 10
        if(int(num) < 10) {

        // Return the padded number
        return "0" + num;
        }

        // Return the original number if
        // padding is not required
        return num;
      }
      //------------------------------------------------------------

      image(bluetoothAlt, 110, 6, 28, 28);
      image(signalAlt, 880, 2, 40, 40);
      image(batteryAlt, 920, -5, 55, 55);
     
      image(returnbtn, 60, 50, 45, 45);

      push();
        fill(186, 184, 171);
        textSize(16);
          text("last updated 5 days ago", 410, 90);
        
        strokeWeight(3);
        stroke(186, 184, 171);
          line(240, 120, 760, 120);
      pop();    

      push();
        textFont(f1);
        fill(30, 30, 30);
        textSize(32);
        text( "Note 2 to Self" , 100, 200);
        push();
        textSize(19);
          text( "You are probably confused, right?:" , 100, 260);
          text( "Don't worry, the camera is supposed to be blank. There is no camera :).\n\nSee that yellow prompt at the bottom left?\nThat's what YOU are capturing.\n\nThose colors and different size circles at the bottom left?\nUse them to capture your memories.\nTry not to rush, breathe and move your brush with precision.\n\n\nAnd for the last time, remember \nyou will LOSE YOUR PHOTO IF YOU LEAVE the camera without taking the picture.\nMove along now.", 100, 300);
        pop();
      pop();
      
 

                              // title,lx,ly, btnW, btnH, upcolor, rollcolor, downcolor
      btnevent1 = checkButtonPress("", "Return", 62, 55, 43, 43, color(220,100,100, 0), color(255, 50), color(250, 0));  
      if (btnevent1) { // Return
        btnevent1 = false;
        this.sceneManager.showScene( main );
      }

        
    }
    
}

////////////////////////////// 5 /////////////////

function credits() {
let btnevent1 =false; // for return to splash screen from credits screen
  this.setup = function()  {
  console.log("We are at setup for credits");
  // access a different scene using the SceneManager

  }

    this.enter = function()
    {
      console.log("We are at entering for credits");
      textAlign(CENTER);

      snda.stop(); 

    }
 
    this.draw = function() {
      background(228, 228, 235);
      // this is the draw function for all p5.play commands
     

      image(returnbtn, 60, 50, 45, 45);

      push();
        textFont(f1);
        fill(0, 0, 0);
        textSize(25);
          text( "Referenced & Incorporated Code:", width/2, 120);
        push();
        translate(0, 50);
        fill(100, 100, 100);
        textSize(18);
          text( "Widgets and Buttons made with p5play", width/2, 160);
          text( "Individual screens powered by p5.SceneManager", width/2, 190);
          text( "Display Time Code from GeeksforGeeks", width/2, 220);0
          text( "iPhone Wallpaper from OSXDaily", width/2, 250);
          text( "Sound FX from Youtube\n(Rain: Teodor MIHALACHE, iPhone Unlock: SoundEffectsFactory, iPhone Camera: Sound Library", width/2, 280);
          text( "Icons made by self, layout based on iPhone's UI", width/2, 330);
        pop();
      pop();

      btnevent1 = checkButtonPress("", "Return", 61, 50, 42, 42, color(220,100,100, 0), color(255, 50), color(250, 0));  
      if (btnevent1) { // Return
        btnevent1 = false;
        this.sceneManager.showScene( splash );
      }

    }

}





// CHILD PARENT CUSTOM FUNCTIONS GO HERE
function checkButtonPress(str, desc, bx, by, boxW, boxH, upcolor, ovcolor, dncolor) {

  let btnc = "";
  let btnstate =false;

  // Test if the cursor is over the box
  if ( mouseX > bx - boxW &&
       mouseX < bx + boxW &&
       mouseY > by - boxH &&
       mouseY < by + boxH ) {
       overBox = true;

    if (!mouseIsPressed) {
      noStroke();
      btnc = ovcolor;
      btnstate = false;
    } else {
      console.log(desc + " pressed");
      noStroke();
      btnc = dncolor;
      btnstate = true;
    }

  } else {
    noStroke();
    btnc = upcolor;
    overBox = false;
  }

  push();
  translate(bx,by);
  fill(btnc);
  rect(0, 0, boxW, boxH, 10); // draw the box

  fill(230);
  noStroke();
  textSize(20);
  textAlign(CENTER);
  text (str, boxW/2, 28);

  pop();

    return btnstate;

}

function playshortsound1() { // Unlock sound
  if ( !sndb.isPlaying() ) {
    sndb.play();
  } else {
    sndb.stop();
 }


}

function playshortsound2() { // Shutter sound
  if ( !sndc.isPlaying() ) {
    sndc.play();
  } else {
    sndc.stop();
 }


}



function getDate()
{
  let date = new Date();
  function formateDate()
  {
    return date.toDateString().slice(4);
  }
  return formateDate();
  
}

function formatting(num) {
  if(int(num) < 10) {
    return "0" + num;
  }
  return num;
}





//---


