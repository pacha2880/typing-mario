var canvas = document.getElementById("gameCanvas");
var context = canvas.getContext("2d");
var scoreCanvas = document.getElementById("scoreboard");
var ctx = scoreCanvas.getContext("2d");

var multiplier = 3;

var marioHeight = 20;
var marioWidth = 15;

var deadMarioHeight = 24;
var deadMarioWidth = 16;

var nakedKoopaHeight = 16;
var nakedKoopaWidth = 19;

var koopaHeight = 27;
var koopaWidth = 16;

var muncherHeight = 16;
var muncherWidth = 16;

var balaHeight = 32;
var balaWidth = 48;

var sunWidth = 720;
var sunHeight = 720;

var upshroomWidth = 1751;
var upshroomHeight = 1739;

var width = 20 * marioWidth * multiplier;
var height = 10 * marioHeight * multiplier;

var loopSpeed = 100;
var timeLevel = 900;

var minDist = multiplier * marioWidth;