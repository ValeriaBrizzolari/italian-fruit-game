let fruit = [
  { translations: { it: "mela", en: "apple" }, image: "apple.png" },
  { translations: { it: "ciliegia", en: "cherry" }, image: "cherry.png" },
  { translations: { it: "prugna", en: "plum" }, image: "plum.png" },
  {
    translations: { it: "fragola", en: "strawberry" },
    image: "strawberry.png",
  },
  { translations: { it: "mora", en: "blackberry" }, image: "blackberry.png" },
  { translations: { it: "mirtillo", en: "blueberry" }, image: "blueberry.png" },
  { translations: { it: "lampone", en: "raspberry" }, image: "raspberry.png" },
  { translations: { it: "limone", en: "lemon" }, image: "lemon.png" },
  { translations: { it: "arancia", en: "orange" }, image: "orange.png" },
  { translations: { it: "albicocca", en: "apricot" }, image: "apricot.png" },
  {
    translations: { it: "anguria", en: "watermelon" },
    image: "watermelon.png",
  },
  { translations: { it: "pera", en: "pear" }, image: "pear.png" },
  { translations: { it: "pesca", en: "peach" }, image: "peach.png" },
  {
    translations: { it: "melograno", en: "pomegranate" },
    image: "pomegranate.png",
  },
  { translations: { it: "uva", en: "grapes" }, image: "grapes.png" },
];
let started = false;
let level = 0;
let mode = "it";
let interfaceLanguage = "en";
let gameFruit = [];
let currentChoices = [];
let correctAnswer;
let clickedFruit;
let buttons = document.querySelectorAll(".choice");
const siteTitle = document.querySelector(".site-title");
const levelLabel = document.querySelector(".pill-label");
const promptWord = document.querySelector("#prompt-word");
const hintText = document.querySelector("#hint-text");
const startButton = document.querySelector("#start-button");
const resultText = document.querySelector("#result-text");
const languageToggle = document.querySelector("#language-toggle");
let levelValue = document.querySelector("#level-value");
const star1 = document.querySelector("#star-1");
const star2 = document.querySelector("#star-2");
const star3 = document.querySelector("#star-3");
const star4 = document.querySelector("#star-4");

function makeSound() {
  let correctItemSound = new Audio(
    "/sounds/" + correctAnswer.translations[mode] + ".mp3",
  );
  correctItemSound.play();
}

function t(en, it) {
  if (interfaceLanguage === "en") {
    return en;
  } else {
    return it;
  }
}
function updateInterface() {
  hintText.innerText = t("Click the right fruit", "Clicca la frutta giusta");
  levelLabel.innerText = t("Level", "Livello");
  siteTitle.innerText = t("FRUIT", "FRUTTA");
  if (!started) {
    promptWord.innerText = t("PRESS START", "PREMI START");
  }
}
function updateStars(totalItems) {
  const progress = level / totalItems;

  if (progress >= 0.25) {
    star1.classList.add("filled");
  }

  if (progress >= 0.5) {
    star2.classList.add("filled");
  }

  if (progress >= 0.75) {
    star3.classList.add("filled");
  }

  if (level === totalItems) {
    star4.classList.add("filled");
  }
}
languageToggle.addEventListener("click", function () {
  if (mode === "it") {
    mode = "en";
    interfaceLanguage = "it";
  } else {
    mode = "it";
    interfaceLanguage = "en";
  }
  languageToggle.classList.toggle("en");
  updateInterface();
  if (started) {
    startOver();
  }
});
startButton.addEventListener("click", function () {
  if (!started) {
    started = true;
    level = 0;
    gameFruit = [...fruit];
    shuffle(gameFruit);
    nextRound();
  }
});
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
function nextRound() {
  currentChoices = [];
  correctAnswer = gameFruit[level];
  currentChoices.push(correctAnswer);
  makeSound();
  promptWord.innerText = correctAnswer.translations[mode];
  wrongChoices(correctAnswer);
  shuffle(currentChoices);
  displayChoices(currentChoices);
  levelValue.innerText = level + 1;
}
function displayChoices(items) {
  let images = document.querySelectorAll(".choice img");
  for (let i = 0; i < items.length; i++) {
    images[i].setAttribute("src", "images/" + currentChoices[i].image);
    images[i].setAttribute("alt", currentChoices[i].translations.en);
    buttons[i].dataset.fruit = currentChoices[i].image;
  }
}

function wrongChoices(object) {
  let firstWrongFruitIndex = Math.floor(Math.random() * fruit.length);
  let secondWrongFruitIndex = Math.floor(Math.random() * fruit.length);
  while (
    fruit[firstWrongFruitIndex] === fruit[secondWrongFruitIndex] ||
    fruit[firstWrongFruitIndex] === object ||
    fruit[secondWrongFruitIndex] === object
  ) {
    while (object === fruit[firstWrongFruitIndex]) {
      firstWrongFruitIndex = Math.floor(Math.random() * fruit.length);
    }
    while (object === fruit[secondWrongFruitIndex]) {
      secondWrongFruitIndex = Math.floor(Math.random() * fruit.length);
    }
    while (
      firstWrongFruitIndex === secondWrongFruitIndex ||
      object === fruit[firstWrongFruitIndex]
    ) {
      secondWrongFruitIndex = Math.floor(Math.random() * fruit.length);
    }
  }
  currentChoices.push(
    fruit[firstWrongFruitIndex],
    fruit[secondWrongFruitIndex],
  );
}

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    if (started) {
      let clickedButton = this;
      clickedFruit = this.dataset.fruit;
      if (clickedFruit === correctAnswer.image) {
        resultText.innerText = t("Correct!", "Esatto!");
        let correctSound = new Audio("/sounds/correctAnswer.wav");
        correctSound.play();
        clickedButton.classList.add("correct");
        setTimeout(function () {
          clickedButton.classList.remove("correct");
        }, 800);
        level++;
        updateStars(gameFruit.length);
        if (level === gameFruit.length) {
          promptWord.innerText = t("Great job, you won!", "Bravo, hai vinto!");
          if (mode === "en") {
            let winningGameSoundIt = new Audio("/sounds/MessaggioVincita.mp3");
            winningGameSoundIt.play();
          } else {
            let winningGameSoundEn = new Audio("/sounds/WinVoiceMessage.mp3");
            winningGameSoundEn.play();
          }
          let gameWonSound = new Audio("/sounds/gameWon.wav");
          gameWonSound.play();
          confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
          confetti({ particleCount: 120, spread: 70, origin: { x: 0.2 } });
          confetti({ particleCount: 120, spread: 70, origin: { x: 0.8 } });
          resultText.innerText = "";
          setTimeout(function () {
            startOver();
          }, 3000);
          return;
        }
        setTimeout(function () {
          resultText.innerText = "";
          nextRound();
        }, 800);
      } else {
        resultText.innerText = t(
          "OOPPPSS, wrong answer!",
          "OOPPPSS, sbagliato!",
        );
        clickedButton.classList.add("wrong");
        let gameOverSound = new Audio("/sounds/gameOver.wav");
        gameOverSound.play();
        document.querySelector(".app").classList.add("game-over");
        setTimeout(function () {
          clickedButton.classList.remove("wrong");
          document.querySelector(".app").classList.remove("game-over");
        }, 800);
        setTimeout(function () {
          startOver();
        }, 1000);
      }
    }
  });
}
function startOver() {
  started = false;
  level = 0;
  levelValue.innerText = 0;
  startButton.style.display = "block";
  currentChoices = [];
  gameFruit = [];
  updateInterface();
  resultText.innerText = "";
  star1.classList.remove("filled");
  star2.classList.remove("filled");
  star3.classList.remove("filled");
  star4.classList.remove("filled");
}
