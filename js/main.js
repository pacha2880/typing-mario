var mario;
var marioDying;

var skyFront;
var skyBack;
var sun;

var enemies;

var speedEnemies;
var speedSkyFront;
var speedSkyBack;

var level;
var lives;
var fallos;
var distMinBetweenEnemies;
var time;
var score;

var keyboard;
var pressed;
var flag;

var loopId;

var groundTop;
var groundFiller;
var hand;
var hand0;
var hand1;
var hand2;
var hand3;
var hand4;
var finguers;
var lastChar;

var a1;
var audio;
var audioStomp;
var audioSquish;
var audioDead;
var audioStageClear;
var audio1LiveUp;
var firstPlay=false;

function init(){
	canvas.width = width;
	canvas.height = height;
	scoreCanvas.width = 200;
	scoreCanvas.height = 200;

	level = 0;

	lives = 3;
	fallos = 0;
	score = 0;

	
	distMinBetweenEnemies = 3 * multiplier * marioWidth;

	keyboard = {};
	pressed = false;
	flag = true;

	addKeyboardEvents();

	initAudio();
	initSun();
	initGround();
	resetLevel();
}

function initAudio() {
	a1=true;
	
	audio =document.createElement('audio');
	document.body.appendChild(audio);
	audio.setAttribute('src','audio/Overworld.mp3');
	
	audioStomp =document.createElement('audio');
	document.body.appendChild(audioStomp);
	audioStomp.setAttribute('src','audio/smb_stomp.wav');
	
	audioSquish = document.createElement('audio');
	document.body.appendChild(audioSquish);
	audioSquish.setAttribute('src','audio/Squish.mp3');
	
	audioDead = document.createElement('audio');
	document.body.appendChild(audioDead);
	audioDead.setAttribute('src','audio/Dead mario.mp3');
	
	audioStageClear = document.createElement('audio');
	document.body.appendChild(audioStageClear);
	audioStageClear.setAttribute('src','audio/smb_stage_clear.wav');

	audio1LiveUp = document.createElement('audio');
	document.body.appendChild(audio1LiveUp);
	audio1LiveUp.setAttribute('src','audio/1up.mp3');

	firstPlay=false;
}

function initSun(){
	var size = 5 * multiplier * marioWidth;

	sun = object("images/sun.gif", width - 1.2 * size, 25,
				size, size,
				sunWidth, sunHeight, 0, sunWidth);
}

function initGround(){
	groundTop = new Image();
	groundTop.src = "images/ground-top.gif";

	groundFiller = new Image();
	groundFiller.src = "images/ground-filler.gif";

	hand = new Image();
	hand.src = "images/hand.png";
	hand0 = new Image();
	hand0.src = "images/hand0.png";
	hand1 = new Image();
	hand1.src = "images/hand1.png";
	hand2 = new Image();
	hand2.src = "images/hand2.png";
	hand3 = new Image();
	hand3.src = "images/hand3.png";
	hand4 = new Image();
	hand4.src = "images/hand4.png";
}

function resetLevel(){
	speedSkyFront = 10;

	speedSkyBack = 5;

	restartSky();

	mario = object("images/Running-mario.gif",
				3 * multiplier * marioWidth,
				height - 2 * multiplier * marioHeight,
				multiplier * marioWidth,
				multiplier * marioHeight,
				marioWidth,
				marioHeight,
				0,
				4 * marioWidth);

	enemies = [];

	speedEnemies = 5;

	time = timeLevel;

	audio.volume = 1;

	skyFront.img.onload = function(){
		loopId = window.setInterval(loop, loopSpeed);
	}
}

function restartSky(){
	skyFront = newSky("images/sky.gif", width, height - multiplier * marioHeight, speedSkyFront);
	skyBack = newSky("images/sky.gif", width, height - multiplier * marioHeight, speedSkyBack);
}

function loop(){

	paintSky();
	paintGround();
	paintScoreboard();
	paintHands();
	checkAudio();
	mute();
	mario.paint();
	updateEnemies();
	checkDie();
	deleteEnemy();
	paintEnemies();

	if(--time % 200 == 0){
		updateSpeed();
	}
}

function paintScoreboard() {
	ctx.fillStyle = "black";
	ctx.fillRect(0, 0, scoreCanvas.width, scoreCanvas.height);

	ctx.font = "30px Arial";
	ctx.fillStyle = "white";
	ctx.fillText("Nivel " + (level + 1), 10, 35);	
	ctx.fillText("Vidas: " + lives,10, 85);	
	ctx.fillText("Puntos: " + score, 10, 135);	
	ctx.fillText("Fallos: " + fallos,10, 185);	
}

function paintSky(){
	context.fillStyle = "#1E90FF";
	context.fillRect(0, 0, canvas.width, canvas.height);

	sun.paint();

	renderSky(skyBack);
	renderSky(skyFront);
}

function renderSky(sky){
	sky.paint();

	var prevX = sky.posX;

	var overX = sky.posX > 0 ? sky.posX - width : sky.posX + width;

	sky.posX = overX;

	sky.paint();

	sky.posX = prevX;

	sky.move();

	if(sky.posX <= -width){
		sky.posX = width;
	}
}

function paintHands(){
	context.save();
	context.translate(width, 0);
	context.scale(-1, 1);
	context.drawImage(hand, 300, 50,250,250);
	context.restore();
	context.drawImage(hand, 50, 50,250,250);	
	if(enemies.length>0){
		if(enemies[0].strAd){
			last = enemies[0].str.charAt(enemies[0].strAd.length);
		}
		else
			last = enemies[0].str;
		switch(last)
		{
			case 'Z': case 'A': case 'Q': case '1': context.drawImage(hand4,50,50,250,250); break;
			case 'X': case 'S': case 'W': case '2': context.drawImage(hand3,50,50,250,250); break;
			case 'C': case 'D': case 'E': case '3': context.drawImage(hand2,50,50,250,250); break;
			case 'V': case 'F': case 'R': case '4': case 'B': case 'G': case 'T': case '5': context.drawImage(hand1,50,50,250,250); break;
			case ' ': context.drawImage(hand0,50,50,250,250); break;
		}
		context.save();
		context.translate(width, 0);
		context.scale(-1, 1);
		switch(last)
		{
			case 'P': case '0': context.drawImage(hand4,300,50,250,250); break;
			case '.': case 'L': case 'O': case '9': context.drawImage(hand3,300,50,250,250); break;
			case ',': case 'K': case 'I': case '8': context.drawImage(hand2,300,50,250,250); break;
			case 'M': case 'J': case 'U': case '7': case 'N': case 'H': case 'Y': case '6': context.drawImage(hand1,300,50,250,250); break;
			case ' ': context.drawImage(hand0,300,50,250,250); break;
		}
		context.restore();
	}	
}

function paintGround(){
	for(var x = 0; x <= width - multiplier * marioWidth; x += (multiplier * marioWidth)){
		context.drawImage(groundFiller, x, height - (multiplier * marioHeight) / 2, (multiplier * marioWidth), (multiplier * marioHeight) / 2);
		context.drawImage(groundTop, x, height - (multiplier * marioHeight), (multiplier * marioWidth), (multiplier * marioHeight) / 2);
	}
}

function updateEnemies(){
	var lastX = width;

	if(enemies.length > 0){
		lastX -= enemies[enemies.length - 1].posX;
	}

	if(lastX >= minDist && lastX >= distMinBetweenEnemies){
		var rnd = Math.random();

		if(rnd >= 0.95){
			generateEnemy();
		}
	}
}

function generateEnemy(){
	var random = Math.random();

	var enemy = {};

	if(Math.floor(random * 100) % 20 == 0){
		enemy = object("images/1upshroom.png",
						width,
						height - 2 * multiplier * marioHeight,
						multiplier * marioHeight,
						multiplier * marioHeight,
						upshroomWidth,
						upshroomHeight,
						speedEnemies,
						upshroomWidth);

		enemy.red = false;
		enemy.font = "40px Arial";

		enemy.str = generateStr(0);
		enemy.life = true;
	}
	else{
		random = Math.floor(random * (level + 1));
		enemy.life = false;
		switch(random){
			case 0:
				enemy = object("images/Naked-koopa-walking.gif",
							width,
							height - multiplier * (marioHeight + nakedKoopaHeight),
							multiplier * nakedKoopaWidth,
							multiplier * nakedKoopaHeight,
							nakedKoopaWidth,
							nakedKoopaHeight,
							speedEnemies,
							nakedKoopaWidth * 2);
				enemy.red = false;
				enemy.font = "40px Arial";

				enemy.str = generateStr(0);
				break;
			case 1:
				enemy = object("images/Red-koopa-walking.gif",
							width,
							height - multiplier * (marioHeight + koopaHeight),
							multiplier * koopaWidth,
							multiplier * koopaHeight,
							koopaWidth,
							koopaHeight,
							speedEnemies,
							koopaWidth * 2);
				enemy.red = true;
				enemy.font = "40px Arial";

				enemy.str = generateStr(0);
				break;
			case 2:
				enemy = object("images/Muncher.gif",
							width,
							height - multiplier * (marioHeight + muncherHeight),
							multiplier * muncherWidth,
							multiplier * muncherHeight,
							muncherWidth,
							muncherHeight,
							speedEnemies,
							muncherWidth * 2);
				enemy.red = false;
				enemy.font = "30px Arial";
				enemy.long = true;

				enemy.str = generateStr(1);
				break;
				case 3:
				enemy = object("images/bala.png",
							width,
							height - multiplier * (marioHeight + balaHeight),
							multiplier * balaWidth,
							multiplier * balaHeight,
							1400,
							1400,
							speedEnemies,
							1400);
				enemy.red = false;
				enemy.font = "20px Arial";
				enemy.long = true;

				enemy.str = generateStr(2);
				break;

		}
	}

	enemy.alive = true;

	enemies.push(enemy);
}

function checkDie(){
	var enemy = enemies[0];

	if(enemy){
		if(enemy.posX <= mario.posX){
			enemies.shift();

			if(!enemy.life){
				lives--;
				enemies = [];
			}
			if(lives == 0){
				window.clearInterval(loopId);
				gameOver();
			}
		}
	}
}

function gameOver(){
	audio.volume = 0;
	audioDead.play();
	marioDying = object("images/Dead-mario.gif",
				3 * multiplier * deadMarioWidth,
				height - multiplier * (marioHeight + deadMarioHeight),
				multiplier * deadMarioWidth,
				multiplier * deadMarioHeight,
				deadMarioWidth,
				deadMarioHeight,
				0,
				2 * deadMarioWidth,
				5);

	skyFront.speedX = 0;
	skyBack.speedX = 0;

	time = 30;
	loopId = setInterval(paintDead, loopSpeed);
}

function paintDead(){
	paintSky();
	paintGround();
	paintScoreboard();
	paintMarioDying();

	if(time-- == 0){
		window.clearInterval(loopId);
	}
}

function paintMarioDying(){
	marioDying.paint();
	marioDying.moveY();
}

function deleteEnemy(){
	var enemy = enemies[0];

	if(enemy){
		if(flag){
			if(keyboard[enemy.str.charAt(enemy.strAd ? enemy.strAd.length : 0).charCodeAt(0)]){
				flag = false;

				if(enemy.long){
					if(enemy.strAd){
						if(enemy.strAd.length + 1 == enemy.str.length){
							enemy.alive = false;
							audioStomp.play();
						}
						else{
							enemy.strAd += enemy.str.charAt(enemy.strAd.length);
						}
					}
					else{
						enemy.strAd = "";
						enemy.strAd += enemy.str.charAt(0);
					}
				}
				else{
					score++;

					if(enemy.red){
						audioSquish.play();

						enemy.img.src = "images/Naked-koopa-walking.gif";
						enemy.posY = height - multiplier * (marioHeight + nakedKoopaHeight);
						enemy.width = multiplier * nakedKoopaWidth;
						enemy.height = multiplier * nakedKoopaHeight;
						enemy.realWidth = nakedKoopaWidth;
						enemy.realHeight = nakedKoopaHeight;
						enemy.maxWidth = 2 * nakedKoopaWidth;
						enemy.x = 0;
						enemy.str = generateStr(0);
						enemy.font = "40px Arial";
						enemy.red = false;
						enemy.alive = true;
					}
					else{
						if(enemy.life){
							lives++;
							audio1LiveUp.play();
						}
						else{
							audioStomp.play();							
						}
						enemy.alive = false;						
					}
				}
			}
			else{
				if(pressed){
					flag = false;
					fallos++;
					enemy.strAd = null;
				}
			}
		}
		else{
			flag = !pressed;
		}
	}

	enemies = enemies.filter(function(enemy){
		return enemy.alive;
	});
}

function paintEnemies(){
	for(var i = 0; i < enemies.length; i++){
		var enemy = enemies[i];
		enemy.paint();
		enemy.move();

		enemy.speedX = speedEnemies;

		context.font = enemy.font;
		context.fillStyle = "black";
		context.fillText(enemy.str, enemy.posX, height - 3 * multiplier * marioHeight);
		
		if(enemy.strAd){
			context.fillStyle = "white";
			context.fillText(enemy.strAd, enemy.posX, height - 3 * multiplier * marioHeight);
		}
	}
}

function updateSpeed(){
	if(time == 0){
		window.clearInterval(loopId);
		level++;

		level %= 4;

		if(level == 3) 
			distMinBetweenEnemies = 6 * multiplier * marioWidth;

		stageClear();
	}
	else{
		speedEnemies += 2;
		skyFront.speedX += 2;
		skyBack.speedX += 2;
	}
}

function stageClear(){
	audio.volume = 0;
	audioStageClear.play();

	time = 55;

	loopId = window.setInterval(loopStageClear, loopSpeed);
}

function loopStageClear(){
	paintSky();
	paintGround();
	paintScoreboard();
	mario.paint();

	if(time-- == 0){
		window.clearInterval(loopId);
		window.setTimeout(resetLevel, 1000);
	}
}

function checkAudio() {
	if(a1)
	{
		if(parseInt(audio.currentTime)==91)
		{
			audio.setAttribute('src','audio/Super Mario Bros. Original Theme by Nintendo.mp3');
			audio.play();
			a1=false;
		}
	}
	else
	{
		if(parseInt(audio.currentTime)==218)
		{
			audio.setAttribute('src','audio/Overworld.mp3');
			audio.play();
			a1=true;
		}
	}
}

muted=false;
qwe=true;

function mute(){

	if(qwe){
		qwe=false;
		if(keyboard[8])
			muted=!muted;
	}
	else
		qwe=!pressed;
	if(muted) 
		audio.volume=0;
	else
		audio.volume=1;
}

function addKeyboardEvents(){
	addEvent(document, "keydown", function(e){
		if(!firstPlay){
			audio.play();
			firstPlay=true;
		}
		for(var i = 0; i <= 90; i++){
			keyboard[i] = false;
		}
		pressed = true;
		if(e.keyCode == 188){
			keyboard[44] = true;
		}
		else {
			if(e.keyCode == 190){
				keyboard[46] = true;
			}
			else{
				keyboard[e.keyCode] = true;
			}
		}
	});

	addEvent(document, "keyup", function(e){
		pressed = false;
		keyboard[e.keyCode] = false;
	});

	function addEvent(element, eventName, funcion){
		if(element.addEventListener){
			element.addEventListener(eventName, funcion, false);
		}
		else{
			if(element.attachEvent){
				element.attachEvent(eventName, funcion);
			}
		}
	}
}

function generateStr(i){
	var possible = [['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',',','.','1','2','3','4','5','6','7','8','9','0'],
					["PERRO", "GATO", "BOTA", "GORRA", "CAMA", "MESA", "SILLA","ZORRO","QUESO","TORTA","KINDER","LLAVE","ACCION","EXCUSA","VIVO",
						"EN","MI","CASA","YO","TU","EL","ELLA","USTED","ERES","ES","ERA","AYER","COMI","DUERMO","CARA","NARIZ","LEON","CERRO",
						"AMIGO","CUENTO","DE","TREN","MICRO","PERA","UVA","UNO","DOS","TRES","CUATRO","CINCO","SEIS","SIETE","CENA","BUENO","MALO"],
					["TENGO HAMBRE","HOLA, SOY GOKU","HOLA MUNDO","DOS MAS DOS ES CUATRO","ES MAGICO","ESTE JUEGO","MERECE UN CIEN","PONGANOS 100",
					"3 MAS 4 ES 7","HACE CALOR","COLOR ESPERANZA"]];

	var index = Math.floor(Math.random() * possible[i].length);

	return possible[i][index];
}

init();