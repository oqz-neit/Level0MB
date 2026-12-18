var canvas = document.getElementById("canvas");
var context = canvas.getContext("2d");
var timer;
var interval;

clickBox = new GameObject({x: 500, y: 400, width: 600, height: 150, color: "#000000"});

//mouse click and dialogue variables declared
var mouse = {x: 0, y: 0};
var clicked = false;
var dialogueOpen = false;
var dialogueText =  "What's up!"; // initial dialogue opener
var textColor = "white";
var speakerName = "Jester Jackson";
var nameColor = "orange";

//conversation and choices
var showResponses = false;

var options = ["I'm doing good", "...", "Why do you look like that?"];
var replies = ["That's great!", "forgot how to talk or something?", "I AM GOING TO EVISICERATE YOU"];

var buttons = [];
for(var i = 0; i < options.length; i++)
    {
        buttons.push(new GameObject({x:500, y: 585 + i * 60, width: 400, height: 50, color: "black"}))
    }


canvas.addEventListener("mousedown", click); //click highlight event listener
canvas.addEventListener("mousemove", move); // mouse move event listener

function move(e)
{
    var rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
}

function click(e) //mouse click event
{
var rect = canvas.getBoundingClientRect();
mouse.x = e.clientX - rect.left;
mouse.y = e.clientY - rect.top;
clicked = true

}

interval = 1000/60;
timer = setInterval(animate, interval);

function animate() 
{
 context.clearRect(0, 0, canvas.width, canvas.height);
  
  if(clicked) //click to dialogue 
    {
        if(showResponses)
            {
                for(var i = 0; i < buttons.length; i++)
                    {
                        if(buttons[i].hitTestPoint(mouse))
                            {
                                dialogueText = replies[i];
                                showResponses = false;
                            }
                    }
            }
        else if(dialogueOpen)
            {
                dialogueOpen = false;
            }
            else if(clickBox.hitTestPoint(mouse))
                {
                    dialogueOpen = true;
                    showResponses = true;
                    dialogueText = "What's up!";
                }
                clicked = false;
    }



 clickBox.drawRect();

 if(dialogueOpen || clickBox.hitTestPoint(mouse))
    {
        clickBox.drawOutline("yellow");
    }
 
 if(dialogueOpen) //drawing block
    {
        
         
           //box
         context.fillStyle = "grey";
         context.fillRect(50,50, 900, 150);
         
            // text & name
        
        context.font = "24px Arial";
        context.fillStyle = nameColor;
        context.fillText(speakerName, 80, 90); //name
        context.fillStyle = textColor;
        context.fillText(dialogueText, 80, 130); //text
        
        if(showResponses)
            {
                context.fillStyle = "grey";
                context.fillRect(50, 520, 900, 250);

                context.fillStyle = "lightblue";
                context.fillText("Choose a response:", 80, 550);

                for(var i = 0; i < buttons.length; i++)
                {
                    buttons[i].drawRect();
                    context.fillStyle = "white";
                    context.fillText((i + 1) + ". " + options[i], buttons[i].x - buttons[i].width/2 + 20,  buttons[i].y + 8);
                }
            }

    }
}