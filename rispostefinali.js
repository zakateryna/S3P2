// ESERCIZIO 7: Cambia il contenuto del tag h1

function changeTitle() {
  let primoH1 = document.querySelector("h1");
  primoH1.textContent = "New STORE - Smartphone Top!"
}

function changedTitle(){
  let secondoH1 = document.querySelector("h1");
  secondoH1.textContent = "SMARTPHONE STORE"
}
  let finalH1 = document.querySelector("h1")


finalH1.addEventListener("mouseenter", changeTitle);
finalH1.addEventListener("mouseleave", changedTitle);


  // ESERCIZIO 8: Cambia il colore di background della pagina

function changeColor() {
  let newColor = document.querySelector('body')
  newColor.style.backgroundColor = "#522a73";
}
changeColor();


  // ESERCIZIO 9: Cambia l'indirizzo nel footer con uno fittizio

  function changeAdress() {
  let footer = document.querySelector("footer")
  footer.textContent = "Via dello Smartphone, 404";
}
changeAdress();

  // ESERCIZIO 10: Aggiunge una classe CSS a ogni link Amazon della tabella

  function addClass() {
  let amazonLinks = document.querySelectorAll('.amazon');
  amazonLinks.forEach(link => {
  link.classList.add('new-class');
});
}
addClass();


  // ESERCIZIO 11: Aggiunge/toglie una classe CSS alle immagini per mostrarle o nasconderle

  function addNewClass() {
  let image = document.querySelectorAll('.image');
  image.forEach(image => {
  image.classList.toggle("hidden");
});
}
addNewClass();

  // ESERCIZIO 12: Cambia il colore del prezzo di ogni prodotto a caso ogni volta

  function changeColorPrice() {
  let prezzi = document.querySelectorAll(".price");
  let colori = ["red", "green", "blue", "orange", "purple", "brown"];
  prezzi.forEach(prezzo => {
 let coloreRandom = colori[Math.floor(Math.random() * colori.length)];
  prezzo.style.color = coloreRandom;
});
}
changeColorPrice();


