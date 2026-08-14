var drums = document.querySelectorAll(".drum");
for (let i = 0; i < drums.length; i++) {
  drums[i].addEventListener("click", function () {
    var button = this.innerHTML;
    makesound(button);
    buttonAnimation(button);
  });
}
document.addEventListener("keypress", function (event) {
  makesound(event.key);
  buttonAnimation(event.key);
});

function makesound(button) {
  switch (button) {
    case "w":
      var sound = new Audio("./sounds/tom-1.mp3");
      sound.volume = 0.2;
      sound.play();
      break;
    case "a":
      var sound = new Audio("./sounds/tom-2.mp3");
      sound.volume = 0.2;
      sound.play();
      break;
    case "s":
      var sound = new Audio("./sounds/tom-3.mp3");
      sound.volume = 0.2;
      sound.play();
      break;
    case "d":
      var sound = new Audio("./sounds/tom-4.mp3");
      sound.volume = 0.2;
      sound.play();
      break;
    case "j":
      var sound = new Audio("./sounds/crash.mp3");
      sound.volume = 0.2;
      sound.play();
      break;
    case "k":
      var sound = new Audio("./sounds/kick-bass.mp3");
      sound.volume = 0.2;
      sound.play();
      break;
    case "l":
      var sound = new Audio("./sounds/snare.mp3");
      sound.volume = 0.2;
      sound.play();
      break;
    default:
      console.log("Key pressed without sound: " + button);
      break;
  }
}
function buttonAnimation(key)
{
  var activebutton= document.querySelector("."+key);
  activebutton.classList.toggle("pressed");
  setTimeout(function(){
    activebutton.classList.toggle("pressed");
  },250)
}
