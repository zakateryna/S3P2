<script>

  // ESERCIZIO 7: Cambia il contenuto del tag h1

  function cambiaTitolo() {
  const h1 = document.querySelector("h1");
  h1.textContent = "NUOVO STORE - Smartphone Top!";
}

  // ESERCIZIO 8: Cambia il colore di background della pagina

  function cambiaSfondo() {
  document.body.style.backgroundColor = "#d4f1f9";
}

  // ESERCIZIO 9: Cambia l'indirizzo nel footer con uno fittizio

  function cambiaIndirizzo() {
  const footer = document.querySelector("footer");
  if (footer) {
  footer.textContent = "Via delle Stelle 42, 99999 Galassia Lontana";
}
}

  // ESERCIZIO 10: Aggiunge una classe CSS a ogni link Amazon della tabella

  function evidenziaLinkAmazon() {
  const amazonLinks = document.querySelectorAll("a[href*='amazon']");
  amazonLinks.forEach(link => {
  link.classList.add("evidenziato-amazon");
});
}

  // ESERCIZIO 11: Aggiunge/toglie una classe CSS alle immagini per mostrarle o nasconderle

  function toggleImmagini() {
  const immagini = document.querySelectorAll("img");
  immagini.forEach(img => {
  img.classList.toggle("nascosta");
});
}

  // ESERCIZIO 12: Cambia il colore del prezzo di ogni prodotto a caso ogni volta

  function cambiaColorePrezzi() {
  const prezzi = document.querySelectorAll(".price");
  const colori = ["red", "green", "blue", "orange", "purple", "brown"];
  prezzi.forEach(prezzo => {
  const coloreRandom = colori[Math.floor(Math.random() * colori.length)];
  prezzo.style.color = coloreRandom;
});
}
</script>

