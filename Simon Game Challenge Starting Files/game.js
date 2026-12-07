var gamePattern = [];
var userClickedPattern = [];
var buttonColours = ["red", "blue", "green", "yellow"];

var level = 0;
var started = false;
var acceptingInput = false;

function nextSequence() {
  userClickedPattern = [];
  acceptingInput = false;
  level++;
  $("#level-title").text("Level " + level);

  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);

  showSequence(0);
}

function showSequence(index) {
  if (index >= gamePattern.length) {
    acceptingInput = true;
    return;
  }

  var colour = gamePattern[index];
  setTimeout(function () {
    $("#" + colour).fadeOut(100).fadeIn(100);
    playSound(colour);
    showSequence(index + 1);
  }, 600);
}

const sound1 = new Audio('./sounds/green.mp3');
const sound2 = new Audio('./sounds/blue.mp3');
const sound3 = new Audio('./sounds/red.mp3');
const sound4 = new Audio('./sounds/wrong.mp3');
const sound5 = new Audio('./sounds/yellow.mp3');

function playSound(name) {
  if (name === "green") {
    sound1.currentTime = 0;
    sound1.play();
  } else if (name === "blue") {
    sound2.currentTime = 0;
    sound2.play();
  } else if (name === "red") {
    sound3.currentTime = 0;
    sound3.play();
  } else if (name === "yellow") {
    sound5.currentTime = 0;
    sound5.play();
  } else if (name === "wrong") {
    sound4.currentTime = 0;
    sound4.play();
  }
}

function startGame() {
  gamePattern = [];
  userClickedPattern = [];
  level = 0;
  started = true;
  $("body").removeClass("game-over");
  nextSequence();
}

function checkAnswer(currentIndex) {
  if (userClickedPattern[currentIndex] !== gamePattern[currentIndex]) {
    playSound("wrong");
    $("body").addClass("game-over");
    $("#level-title").text("Game over, press any key to restart");
    started = false;
    acceptingInput = false;

    setTimeout(function () {
      $("body").removeClass("game-over");
    }, 200);
    return;
  }

  if (userClickedPattern.length === gamePattern.length) {
    setTimeout(nextSequence, 800);
  }
}

$(document).keydown(function () {
  if (!started) {
    startGame();
  }
});

$(".btn").click(function () {
  if (!started || !acceptingInput) {
    return;
  }

  var buttonColour = $(this).attr("id");
  userClickedPattern.push(buttonColour);

  var clickedButton = $(this);
  clickedButton.addClass("pressed").fadeOut(100).fadeIn(100);
  setTimeout(function () {
    clickedButton.removeClass("pressed");
  }, 150);

  playSound(buttonColour);
  checkAnswer(userClickedPattern.length - 1);
});
