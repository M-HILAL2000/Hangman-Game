const letters = "abcdefghijklmnopqrstuvwxyz";

let lettersArray = Array.from(letters);

let lettersContainer = document.querySelector(".letters");

lettersArray.forEach((letter) => {
  let span = document.createElement("span");

  let theLetter = document.createTextNode(letter);

  span.appendChild(theLetter);
  span.className = "letter-box";
  lettersContainer.appendChild(span);
});
//Object of Words + Categories
let words = {
  programming: [
    "javascript",
    "python",
    "java",
    "csharp",
    "ruby",
    "php",
    "swift",
    "kotlin",
    "typescript",
    "golang",
    "rust",
    "scala",
    "perl",
    "haskell",
    "elixir",
  ],
  movies: [
    "inception",
    "inter stellar",
    "the matrix",
    "the godfather",
    "pulp fiction",
    "fight club",
    "thedarkknight",
    "forrest gump",
    "the lord of the rings",
    "starwars",
    "the avengers",
    "gladiator",
    "the terminator",
    "the lionking",
    "schindlers list",
  ],
  music: [
    "beatles",
    "queen",
    "nirvana",
    "pinkfloyd",
    "ledzeppelin",
    "the rollingstones",
    "u2",
    "thewho",
    "acdc",
    "metallica",
    "radiohead",
    "thepolice",
    "coldplay",
    "oasis",
    "the kinks",
  ],
  sports: [
    "football",
    "basketball",
    "tennis",
    "cricket",
    "baseball",
    "hockey",
    "golf",
    "rugby",
    "volleyball",
    "swimming",
    "boxing",
    "mma",
    "athletics",
    "cycling",
    "table tennis",
  ],
  animals: [
    "elephant",
    "giraffe",
    "dolphin",
    "kangaroo",
    "panda",
    "penguin",
    "tiger",
    "lion",
    "zebra",
    "koala",
    "crocodile",
    "hippopotamus",
    "rhinoceros",
    "cheetah",
    "gorilla",
  ],
  countries: [
    "canada",
    "brazil",
    "australia",
    "japan",
    "germany",
    "france",
    "italy",
    "spain",
    "india",
    "china",
    "russia",
    "southafrica",
    "mexico",
    "unitedkingdom",
    "unitedstates",
  ],
  food: [
    "pizza",
    "sushi",
    "tacos",
    "burger",
    "pasta",
    "salad",
    "icecream",
    "chocolate",
    "sandwich",
    "steak",
    "curry",
    "noodles",
    "dumplings",
    "waffles",
    "pancakes",
  ],
  technology: ["mobile Phone", "laptop"],
  history: ["ancient egypt", "medieval europe"],
  literature: ["shakespeare", "tolkien"],
  art: ["van gogh", "picasso"],
  geography: ["mountain", "river"],
  fashion: ["clothing", "accessories"],
  science: [
    "biology",
    "chemistry",
    "physics",
    "astronomy",
    "geology",
    "ecology",
    "genetics",
    "meteorology",
    "zoology",
    "botany",
    "anatomy",
    "psychology",
    "sociology",
    "anthropology",
    "philosophy",
  ],
};
//Get Random Property
let allkeys = Object.keys(words);
let randomPropNumber = Math.floor(Math.random() * allkeys.length);
let randomPropName = allkeys[randomPropNumber];
let randomPropValue = words[randomPropName];
//Get Random Word
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
let randomValueValue = randomPropValue[randomValueNumber];
//Set Category Info
document.querySelector(".game-info .category span").innerHTML = randomPropName;
//####################################
let lettersGuessContainer = document.querySelector(".letters-guess");

//conver chosen word to array

let lettersAndSpace = Array.from(randomValueValue);

lettersAndSpace.forEach((letter) => {
  let emptySpan = document.createElement("span");

  if (letter === ' ') {
    emptySpan.className = "with-space";
  }
  lettersGuessContainer.appendChild(emptySpan);
});

//Sellect All Spans
let guessSpans = document.querySelectorAll(".letters-guess span");
//set Wrong Attempts 
let wrongAttempts = 0;

//sellect the hangman draw element
let theDraw = document.querySelector(".hangman-draw");

//Handle Click on Letters 
document.addEventListener("click", (e) => {
  let theStatus = false;
  if (e.target.className === 'letter-box') { 

    e.target.classList.add("clicked");

    let theClickedLetter = e.target.innerHTML.toLowerCase();
    
    let theChosenWord = Array.from(randomValueValue.toLowerCase());

    theChosenWord.forEach((wordLetter, wordIndex) => {
 

      if (wordLetter === theClickedLetter) {
         
        theStatus = true;

        guessSpans.forEach((span, spanIndex) => {
          if (wordIndex === spanIndex) {

            span.innerHTML = wordLetter;
          }

        }); 

      }
      
    });
                           //Out side the loop

//Check if the letter is wrong
    if (theStatus !== true) {

      wrongAttempts++;

      theDraw.classList.add(`wrong-${wrongAttempts}`);

      //play failed audio
      document.getElementById("fail").play();

      if (wrongAttempts === 8) {

        endGame();
        lettersContainer.classList.add("finished");
      }

    } else {
      //play success audio
        document.getElementById("success").play();
     
    }
           // Check for win
           if (theStatus === true) {
            // Check if all letters are filled
            let allFilled = true;
            guessSpans.forEach(span => {
                if (span.className !== 'with-space' && span.innerHTML === '') {
                    allFilled = false;
                }
            });

            if (allFilled) {
                playagain();
                lettersContainer.classList.add("finished");
            }
        }
  }
});

//end Game function
function endGame() {
  let div = document.createElement("div");
  let span = document.createElement('span');
  let button = document.createElement('button')
  let buttonText = document.createTextNode('🎮 Play Again')
  let spanText = document.createTextNode(`💔 Game Over! The Word Was: ${randomValueValue}`);
  button.appendChild(buttonText);
  div.appendChild(button);
  span.appendChild(spanText);
  span.className = 'text';
  div.appendChild(span);
  div.className = 'popup';
  document.body.appendChild(div);
  document.querySelector('.popup button').onclick = function() {
    window.location.reload();
  }
}
 
function playagain() {
  let div = document.createElement("div");
  let span = document.createElement('span');
  let button = document.createElement('button')
  let buttonText = document.createTextNode('🎉 Play Again')
  let spanText = document.createTextNode(`🎊 Congratulations! You Won! The Word Was: ${randomValueValue}`);
  button.appendChild(buttonText);
  div.appendChild(button);
  span.appendChild(spanText);
  span.className = 'text';
  div.appendChild(span);
  div.className = 'popup';
  document.body.appendChild(div);
  document.querySelector('.popup button').onclick = function() {
    window.location.reload();
  }
}
 