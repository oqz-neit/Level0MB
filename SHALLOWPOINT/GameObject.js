
function GameObject(obj)
{	
this.x = obj.x;
this.y = obj.y;
this.width = obj.width;
this.height = obj.height;
this.color = obj.color;

 this.drawRect = function()
 {
   context.fillStyle = this.color;
   context.fillRect(this.x - this.width/2, this.y - this.height/2, this.width, this.height);

 }

	this.hitTestPoint = function(point)
 {
	if(point.x >= this.x - this.width/2 &&
	   point.x <= this.x + this.width/2 &&
	   point.y >= this.y - this.height/2 &&
	   point.y <= this.y + this.height/2)
	 {
		return true;
	 }
	 return false;
         
	 
 }
 this.drawOutline = function(color)  //outline 
	 {
		context.strokeStyle = color;
		context.lineWidth = 5;
		context.strokeRect(this.x - this.width/2, this.y - this.height/2, this.width, this.height); 
	 }
 
}