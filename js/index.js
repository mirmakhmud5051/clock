let body = document.getElementById("body");
console.log(body);

let box = document.getElementById("box");
console.log(box);

let firstPart = document.getElementById("part1");
console.log(firstPart);

let secondPart = document.getElementById("part2");
console.log(secondPart);

let thirdPart = document.getElementById("part3");
console.log(thirdPart);

let firstSpan = document.getElementById("firstSpan");
console.log(firstSpan);

let secondSpan = document.getElementById("secondSpan");
console.log(secondSpan);

let thirdSpan = document.getElementById("thirdSpan");
console.log(thirdSpan);

let firstText = document.getElementById("firstText");
console.log(firstText);

let secondText = document.getElementById("secondtext");
console.log(secondText);

let thirdText = document.getElementById("thirdText");
console.log(thirdText);

// style
body.style.width = "100%";
body.style.height = "100vh";
body.style.height = "100vh";
body.style.display = "flex";
body.style.alignItems = "center";
body.style.justifyContent = "center";

box.style.width = " 795px";
box.style.height = "400px";
box.style.display = "flex";

firstPart.style.border = "1px solid white";
firstPart.style.width = "265px";
firstPart.style.height = "400px";
firstPart.style.backgroundColor = "rgb(44, 43, 43)";
firstPart.style.color = "white";
firstPart.style.display = "flex";
firstPart.style.alignItems = "center";
firstPart.style.justifyContent = "center";
firstPart.style.fontSize = "90px";
firstPart.style.fontFamily = "Roboto, sans-serif";
firstPart.style.flexDirection = "column";
firstText.style.color = "gray";
firstText.style.fontSize = "30px";

secondPart.style.width = "265px";
secondPart.style.height = "400px";
secondPart.style.border = "1px solid white";
secondPart.style.backgroundColor = "rgb(44, 43, 43)";
secondPart.style.color = "white";
secondPart.style.display = "flex";
secondPart.style.alignItems = "center";
secondPart.style.justifyContent = "center";
secondPart.style.fontSize = "90px";
secondPart.style.fontFamily = "Roboto, sans-serif";
secondPart.style.flexDirection = "column";
secondText.style.fontSize = "30px";
secondText.style.color = "gray";

thirdPart.style.border = "1px solid white";
thirdPart.style.width = "265px";
thirdPart.style.height = "400px";
thirdPart.style.backgroundColor = "rgb(44, 43, 43)";
thirdPart.style.color = "white";
thirdPart.style.display = "flex";
thirdPart.style.alignItems = "center";
thirdPart.style.justifyContent = "center";
thirdPart.style.fontSize = "90px";
thirdPart.style.fontFamily = "Roboto, sans-serif";
thirdPart.style.flexDirection = "column";
thirdText.style.fontSize = "30px";
thirdText.style.color = "gray";

setInterval(() => {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  firstSpan.textContent = hours;
  secondSpan.textContent = minutes;
  thirdSpan.textContent = seconds;
});
