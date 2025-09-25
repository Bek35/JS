 console.log("Привет от JavaScript!");

let name = "Асылбек";
let age = 14;
let hobby = "смотреть телефон";
let hasPet = true;
let favoriteColor = "феолетовый";

console.log(name, age, hobby, hasPet, favoriteColor);

document.getElementById("fact-btn").addEventListener("click", function () {
  alert("мы собираемся талпой и ходим ночю");
});

document.getElementById("greet-btn").addEventListener("click", function () {
  const userName = document.getElementById("username").value;
  if (userName) {
    alert("Привет, " + userName.toUpperCase() + "!");
  } else {
    alert("Пожалуйста, введи своё имя.");
  }
});

let favoriteGames = ["Minecraft", "Standoff 2", "Car parking"];
for (let i = 0; i < favoriteGames.length; i++) {
  console.log("Любимая игра:", favoriteGames[i]);
}

function isEven(number) {
  return number % 2 === 0;
}


document.getElementById("blue-bg-btn").addEventListener("click", function () {
  document.body.classList.toggle("blue-bg");
});

document.getElementById("bold-text-btn").addEventListener("click", function () {
  document.getElementById("about-me").classList.toggle("bold-text");
});
 