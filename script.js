"use strict";

const catGifs = [
  "https://tenor.com/view/kitty-gif-1445973729524582639.gif",
  "https://tenor.com/view/cute-cats-memes-i-love-gif-14945610996281344310.gif",
  "https://tenor.com/view/kitty-cute-cats-kitten-pussy-cat-gif-16103005.gif",
  "https://tenor.com/view/angry-cat-door-doors-behind-gif-2932066563552571305.gif",
  "https://tenor.com/view/sad-gif-3743010737282172028.gif",
  "https://tenor.com/view/cat-gun-gif-8510554628372069925.gif",
];

const title = document.querySelector(".title");
const btnContainer = document.querySelector(".buttons");
const yesBtn = document.querySelector(".btn-yes");
const noBtn = document.querySelector(".btn-no");
const img = document.querySelector(".img");

const MAX_IMAGES = 5;
let play = true;
let noCount = 0;
let noButtonSize = 1;
let yesButtonSize = 1;

yesBtn.addEventListener("click", () => {
  title.innerHTML = "Yay! I Love You!! 💗";
  btnContainer.classList.add("hidden");
  changeImage("yes");
});

noBtn.addEventListener("click", () => {
  if (play) {
    noCount++;
    const imageIndex = Math.min(noCount, MAX_IMAGES);
    changeImage(imageIndex);
    resizeYesButton();
    shrinkNoButton();
    updateNoButtonText();
    if (noCount === MAX_IMAGES) play = false;
  }
});

function resizeYesButton() {
  yesButtonSize *= 1.2;
  yesBtn.style.transform = `scale(${yesButtonSize})`;
}

function shrinkNoButton() {
  noButtonSize *= 0.90;
  noBtn.style.transform = `scale(${noButtonSize})`;
}

function generateMessage(noCount) {
  const messages = [
    "No",
    "Sure kana? talagang talaga?",
    "Pleaseee",
    "I-click mo na kasi yung yes 😤😤😤",
    "Bakit kasi ayaw mo mag yes?? 💔",
    "Wala kang choice sapilitan na ito 😤",
  ];
  return messages[Math.min(noCount, messages.length - 1)];
}

function changeImage(image) {
  img.src =
    image === "yes"
      ? "https://tenor.com/view/cat-kiss-extasyxx-extase-gif-14555706225786948613.gif"
      : catGifs[image];
}

function updateNoButtonText() {
  noBtn.innerHTML = generateMessage(noCount);
}