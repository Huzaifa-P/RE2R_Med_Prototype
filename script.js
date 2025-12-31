/* PUZZLE PROTOTYPE:
> Pick 3 random symbols
> Display symbols on site
> Start timer
> Press A and D to row
> Press W and S to change symbol
> Extra controls:
    > Press E, F, Space or Q to confirm
        > Incorrect row displays "Incorrect"
        > Correct row displays "Correct" and displays time to complete puzzle
    > Press R or click button to reset puzzle + timer
    > Press P or click button to reset PB
*/

let randomizeStart = () => Math.floor(Math.random() * 5);

// CONSTANTS
const lionA1 = ["pigeon.png", "pot.png", "head.png", "harp.png", "fish.png", "lion.png"];
const lionA2 = ["snake.png", "bird.png", "bull.png", "fish.png", "bow.png", "leaf.png"];
const lionA3 = ["bull.png", "fish.png", "bow.png", "leaf.png", "snake.png", "bird.png"];

const lionASolution = [5, 5, 5]

// Variables
let symbolA = randomizeStart(); // randomised 0-4
let symbolB = randomizeStart(); // randomised 0-4
let symbolC = randomizeStart(); // randomised 0-4

let selectedSection = 1; // 1-3

let lionAImage1 = document.createElement("img");
let lionAImage2 = document.createElement("img");
let lionAImage3 = document.createElement("img");

const selectedOpac = "100%";
const unselectedOpac = "85%";

let startTime = performance.now();
let intervalId;
let running = true;

let personalBest = "0s";

function startTimer() {
    startTime = performance.now();
    running = true;

    intervalId = setInterval(() => {
      const now = performance.now();
      const elapsedSeconds = (now - startTime) / 1000;
      document.getElementById("timer").textContent =
        `${elapsedSeconds.toFixed(3)}s`;
    }, 1);
}

function stopTimer() {
    clearInterval(intervalId);
    running = false;
}

function resetTimer() {
    stopTimer();
    document.getElementById("timer").textContent = "0.000s";
    startTimer();
}

const areArraysEqual = (arrA, arrB) => {
    const isLengthEqual = arrA.length === arrB.length
    if (!isLengthEqual) {return false;}

    let isEqual = true;
    for (let i = 0; i < arrA.length; i++) {
       if (arrA[i] !== arrB[i]) {
          return false;
       }
    }
    return isEqual;
}

function createImages() {
    lionAImage1.src = "./lion_images/" + lionA1[symbolA];
    document.getElementById("symbol_one").appendChild(lionAImage1);

    lionAImage2.src = "./lion_images/" + lionA2[symbolB];
    lionAImage2.style = `opacity: ${unselectedOpac}`
    document.getElementById("symbol_two").appendChild(lionAImage2);

    lionAImage3.src = "./lion_images/" + lionA3[symbolC];
    lionAImage3.style = `opacity: ${unselectedOpac}`
    document.getElementById("symbol_three").appendChild(lionAImage3);
}

function changeSymbol(direction) {
    // if (selectedSection == 1) {
        // if (symbolA == 5 && direction == 1) symbolA = 0
        // else if (symbolA == 0 && direction == -1) symbolA = 5
        // else symbolA += direction;

        // lionAImage1.src = "./lion_images/" + lionA1[symbolA];
        // document.getElementById("symbol_one").removeAttribute("img")
        // document.getElementById("symbol_one").appendChild(lionAImage1);
    // }

    let currentImage;
    let currentArray;
    let currentID;
    let currentSymbol;

    if (selectedSection == 1) {
        currentImage = lionAImage1;
        currentArray = lionA1;
        currentID = "symbol_one"
        currentSymbol = symbolA;
    }
    if (selectedSection == 2) {
        currentImage = lionAImage2;
        currentArray = lionA2;
        currentID = "symbol_two"
        currentSymbol = symbolB;
    }
    if (selectedSection == 3) {
        currentImage = lionAImage3;
        currentArray = lionA3;
        currentID = "symbol_three"
        currentSymbol = symbolC;
    }

    if (currentSymbol == 5 && direction == 1) currentSymbol = 0
    else if (currentSymbol == 0 && direction == -1) currentSymbol = 5
    else currentSymbol += direction;

    currentImage.src = "./lion_images/" + currentArray[currentSymbol];
    document.getElementById(currentID).removeAttribute("img")
    document.getElementById(currentID).appendChild(currentImage);

    if (selectedSection == 1) symbolA = currentSymbol
    if (selectedSection == 2) symbolB = currentSymbol
    if (selectedSection == 3) symbolC = currentSymbol
}

function changeSection(direction) {
    if (selectedSection == 1 && direction == -1) selectedSection = 3;
    else if (selectedSection == 3 && direction == 1) selectedSection = 1;
    else selectedSection += direction;

    if (selectedSection == 1) {
        lionAImage1.style = `opacity: ${selectedOpac}`
        lionAImage2.style = `opacity: ${unselectedOpac}`
        lionAImage3.style = `opacity: ${unselectedOpac}`
    }
    if (selectedSection == 2) {
        lionAImage1.style = `opacity: ${unselectedOpac}`
        lionAImage2.style = `opacity: ${selectedOpac}`
        lionAImage3.style = `opacity: ${unselectedOpac}`
    }
    if (selectedSection == 3) {
        lionAImage1.style = `opacity: ${unselectedOpac}`
        lionAImage2.style = `opacity: ${unselectedOpac}`
        lionAImage3.style = `opacity: ${selectedOpac}`
    }
}

function checkBestTime(last, pb) {
    const lastVal = parseFloat(String(last).slice(0, -1));
    const pbVal = parseFloat(String(pb).slice(0, -1));

    // If there's no valid personal best yet, set it to last
    if (isNaN(pbVal) || pbVal === 0) {
        personalBest = last;
        return last;
    }

    // Update only when the new time is strictly better (smaller)
    if (isNaN(lastVal) || lastVal >= pbVal) {
        console.log("No PB update:", last, pb);
        return pb;
    } else {
        personalBest = last;
        return last;
    }
}

function resetPuzzle() {
    symbolA = randomizeStart(); // randomised 0-4
    symbolB = randomizeStart(); // randomised 0-4
    symbolC = randomizeStart(); // randomised 0-4
    selectedSection = 1;
    lionAImage1.style = `opacity: ${selectedOpac}`
    document.getElementById("solution").innerHTML = ""
    resetTimer();
    createImages();
}

function completePuzzle() {
    if (areArraysEqual([symbolA, symbolB, symbolC], lionASolution)) {
        document.getElementById("solution").innerHTML = "CORRECT! Press R to reset"
        document.getElementById("pb").innerHTML = "PB in session: " + checkBestTime(document.getElementById("timer").innerHTML, personalBest)
        document.getElementById("solution").style = "color: green;"
        stopTimer();
    }
    else {
        document.getElementById("solution").innerHTML = "INCORRECT";
        document.getElementById("solution").style = "color: red;"
    }
    
}

document.addEventListener("keydown", event => {
    if (event.key == "w" || event.key == "ArrowUp") changeSymbol(1);
    if (event.key == "s" || event.key == "ArrowDown") changeSymbol(-1);
    if (event.key == "d" || event.key == "ArrowRight") changeSection(1);
    if (event.key == "a" || event.key == "ArrowLeft") changeSection(-1);
    if (event.key == "r") resetPuzzle();
    if ((event.key == " " || event.key == "e" || event.key == "q" || event.key == "f") && running) completePuzzle();
})

createImages()
startTimer();
