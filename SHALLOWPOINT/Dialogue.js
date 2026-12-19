var canvas = document.getElementById("canvas");
var context = canvas.getContext("2d");
var timer;
var interval;

clickBox = new GameObject({x: 500, y: 400, width: 600, height: 150, color: "#000000"});

//mouse click and dialogue variables declared
var mouse = {x: 0, y: 0};
var clicked = false;

//dialogue  variables
var dialogueOpen = false;
var textColor = "white";
var speakerName = "Jester Jackson";
var nameColor = "orange";

//level background images
var commsImage = new Image();
commsImage.src = "images/comms.webp";

var treasuryImage = new Image();
treasuryImage.src = "images/treasury.jpg";

//HUD Images
var crosshairImage = new  Image();
crosshairImage.src = "game_proto_assets/crosshair.png";

var hudImage = new Image();
hudImage.src = "game_proto_assets/hud.png";

//counts frames since level started for text fade animation
var levelTimer = 0;

//conversation and choices
var conversation = [
    {
        lines : ["What's Up"],
        options: ["I'm ready for the job. What's listed?"],
        next:[1]
    },
    {
        lines: ["Today's, Assignment. Stealing information from the secret organization.", "They're two critical locations we can breach.", 
            "The Comms Center:(Low Security) and ", 
            "The Treasury: (Max Security - Quick Reaction required)" ],
        options: ["Comms Center", "Treasury"],
        startLevel: [2,3] // option 0 -> state 2, option 1 -> state 3
    }
];

var currentNode = 0;

//button response, up to 3 nodes
var buttons = [];
for(var i = 0; i < 3; i++)
    {
        buttons.push(new GameObject({x:500, y: 585 + i * 60, width: 800, height: 50, color: "black"}))
    }

    //game states
    var currentState = 0; //whatever state is active
    var states = []; //holds the function
    var levelToLoad = 0; //level loaded after the loading screen 
    var levelName = "";  //shown on the loading screen
    var progress = 0;  //loading bar, 0 to 100

canvas.addEventListener("mousedown", click); //click highlight event listener
canvas.addEventListener("mousemove", move); // mouse move event listener

function move(e)
{
    var rect = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
    mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
}

function click(e) //mouse click event
{
var rect = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
    mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
clicked = true

}

interval = 1000/60;
timer = setInterval(animate, interval);

function animate() 
{
 context.clearRect(0, 0, canvas.width, canvas.height);
 states[currentState]();
}
 //states
 states[0] = function()
 {
    if(clicked) //click to dialogue 
    {
      if(dialogueOpen)
        {
            var node = conversation[currentNode];

            for(var i = 0; i < node.options.length; i++)
                {
                    if(buttons[i].hitTestPoint(mouse))
                        {
                            if(node.startLevel)
                                {
                                    // 1 state choice starts level
                                    levelToLoad = node.startLevel[i];
                                    levelName = node.options[i];
                                    progress = 0;
                                    dialogueOpen = false;
                                    currentState = 1; 
                                }
                                else 
                                    {
                                        currentNode = node.next[i];  //to the next node
                                    }
                        }
                }
        }  

         else if(clickBox.hitTestPoint(mouse))
        {
            dialogueOpen = true;
            currentNode = 0;
        }
        clicked = false;
    }
    //leave the state if a level was just picked
    if(currentState !=0) return;

    //draw character
    clickBox.drawRect();
           //hover / highlight
    if(dialogueOpen || clickBox.hitTestPoint(mouse))
    {
        clickBox.drawOutline("yellow");
    }
 
 
    if(dialogueOpen)
        {
            var node = conversation[currentNode];

            //jester dialogue box
            context.fillStyle = "grey";
            context.fillRect(50, 50, 900, 190);

            //name
            context.font = "24px Arial";
            context.fillStyle = nameColor;
            context.fillText(speakerName, 80, 90);

            //each line, 30px apart
            context.fillStyle = textColor;
            for(var i = 0; i < node.lines.length; i++)
                {
                    context.fillText(node.lines[i], 80, 130 + i * 30);
                }

            //player response menu
            context.fillStyle = "grey";
            context.fillRect(50, 520, 900, 250);

            context.fillStyle = "lightblue";
            context.fillText("Choose a response", 80, 550);

            for(var i = 0; i < node.options.length; i++)
                {
                    buttons[i].drawRect();
                    context.fillStyle = "white";
                    context.fillText((i + 1) + ". " + node.options[i], buttons[i].x - buttons[i].width/2 + 20, buttons[i].y + 8);
                }
        }
   
 }

 // states: fake laoding screen

 states[1] = function()
 {

    //fill the bar a small amount
    progress += Math.random() * 1.5;

    //text
    context.fillStyle = "black";
    context.font = "32px Impact";
    context.textAlign = "center";
    context.fillText("Loading " + levelName + "...", canvas.width/2, 450);
    context.textAlign = "left"; //reset. avoid affecting other text

    //empty bar
    context.strokeStyle = "black";
    context.lineWidth = 3;
    context.strokeRect(200, 480, 600, 40);

    //bar being filled
    context.fillStyle = "orange";
    context.fillRect(200, 480, 600 * (Math.min(progress, 100)/100), 40);

    //bar finished go to level
    if(progress >= 100)
        {
            levelTimer = 0; //fade timer from zero
            canvas.style.cursor = "none"; //hide regular cursor
            currentState = levelToLoad;
        }
}
//drawing the level name and animation
function drawLevelTitle(Title)
{
    levelTimer++;

    //figure out how see-through text should be
    var alpha = 1;
    if(levelTimer > 120)
        {
            alpha = 1 - (levelTimer - 120) / 60;
        }
        if(alpha <= 0) return; //finishes animation stop drawing

        context.globalAlpha = alpha;
        context.fillStyle = "white";
        context.strokeStyle = "black";
        context.lineWidth = 4;
        context.font = "60px impact";
        context.textAlign = "center";
        context.strokeText(Title, canvas.width/2, canvas.height/2);
        context.fillText(Title, canvas.width/2, canvas.height/2);

        context.textAlign = "left";
        context.globalAlpha = 1;
}
//drawing hud
function drawHud()
{
    //keep pixel art sharp
    context.imageSmoothingEnabled = false;
    //hud bottom left
    context.drawImage(hudImage, 20, canvas.height - 192 - 20, 192, 192);
    //crosshair centered on mouse
    context.drawImage(crosshairImage, mouse.x - 96, mouse.y - 96, 192, 192);

    context.imageSmoothingEnabled = true; //reset
}
//state 2 : comms center
states[2]  = function()
{
 context.drawImage(commsImage, 0, 0, canvas.width, canvas.height);
 drawLevelTitle("COMMS CENTER");
 drawHud();
}
//state 3: treasury
states[3] = function()
{
 context.drawImage(treasuryImage, 0, 0, canvas.width, canvas.height);
 drawLevelTitle("TREASURY");
 drawHud();
}

 

