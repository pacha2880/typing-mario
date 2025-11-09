function object(src, posX, posY, width, height, realWidth, realHeight, speedX, maxWidth, speedY){
	var img = new Image();
	img.src = src;

	var obj = {};

	obj.img = img;
	obj.posX = posX;
	obj.posY = posY;
	obj.width = width;
	obj.height = height;
	obj.speedX = speedX;
	obj.realWidth = realWidth;
	obj.realHeight = realHeight;
	obj.maxWidth = maxWidth;
	obj.x = 0;
	obj.speedY = speedY;

	obj.paint = function(){
		context.drawImage(obj.img, obj.x, 0, obj.realWidth, obj.realHeight, obj.posX, obj.posY, obj.width, obj.height);
		obj.x += obj.realWidth;
		obj.x %= obj.maxWidth;
	}

	obj.move = function(){
		obj.posX -= obj.speedX;
	}

	obj.moveY = function(){
		obj.posY += obj.speedY;
	}

	return obj;
}

function newSky(src, width, height, speedX){
	var img = new Image();
	img.src = src;

	var sky = {};

	sky.img = img;
	sky.width = width;
	sky.height = height;
	sky.speedX = speedX;
	sky.posX = 0;

	sky.paint = function(){
		context.drawImage(sky.img, sky.posX, 0, sky.width, sky.height);
	}

	sky.move = function(){
		sky.posX -= sky.speedX;
	}

	return sky;
}