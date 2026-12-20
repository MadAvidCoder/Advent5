// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");
const website = document.querySelector("#website");
const stage = document.querySelector(".stage");

const sobjects = document.querySelectorAll(".object");

// 2. remember where the glass is (x and y)
let posx = 0;
let posy = 0;

// 3. when a key is pressed...
document.onmousemove = function (event) {
  const eventx = event.clientX - stage.getBoundingClientRect().left - 112;
  const eventy = event.clientY - stage.getBoundingClientRect().top - 97;
  if (0 <= eventx && eventx <= 630 && 0 <= eventy && eventy <= 330) {
    posx = eventx;
    posy = eventy;

    glass.style.left = posx - 10 + "px";
    glass.style.top = posy - 10 + "px";

    for (const object of sobjects) {
      if (
        posx - 20 < object.offsetLeft &&
        object.offsetLeft < posx + 20 &&
        posy - 20 < object.offsetTop &&
        object.offsetTop < posy + 20
      ) {
        object.classList.add("big");
        stage.classList.add("open-" + object.id);
      } else {
        object.classList.remove("big");
        stage.classList.remove("open-" + object.id);
      }
    }
  }
};

let player;
function onYouTubeIframeAPIReady() {
  player = new YT.Player("video");
}

document.onkeydown = function (event) {
  if (event.code === "Space" && player) {
    if (player.getPlayerState() === 1) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }

  if (event.key === "ArrowUp") {
    posy -= 10;
  } else if (event.key === "ArrowDown") {
    posy += 10;
  } else if (event.key === "ArrowLeft") {
    posx -= 10;
  } else if (event.key === "ArrowRight") {
    posx += 10;
  }
  if (posy < 0) {
    posy = 0;
  }
  if (posx > 600) {
    posx = 600;
  }
  if (posx < 0) {
    posx = 0;
  }
  if (posy > 300) {
    posy = 300;
  }
  glass.style.left = posx - 10 + "px";
  glass.style.top = posy - 10 + "px";
  // a. ignore keys that aren't arrows
  // b. update: change x and y
  // c. limit: don't let them leave the desk
  // d. move: put the glass at the new position

  for (const object of sobjects) {
    if (
      posx - 20 < object.offsetLeft &&
      object.offsetLeft < posx + 20 &&
      posy - 20 < object.offsetTop &&
      object.offsetTop < posy + 20
    ) {
      object.classList.add("big");
      stage.classList.add("open-" + object.id);
    } else {
      object.classList.remove("big");
      stage.classList.remove("open-" + object.id);
    }
  }
};
