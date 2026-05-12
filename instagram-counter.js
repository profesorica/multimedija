// Čeka da se cijeli HTML dokument učita prije nego što se JavaScript pokrene
document.addEventListener("DOMContentLoaded", function () {

  // Dohvaća Instagram link pomoću njegovog id-ja
  const igLink = document.getElementById("instagramLink");

  // Dohvaća HTML element u kojem će se ispisivati broj klikova
  const igCount = document.getElementById("igCount");

  // Dohvaća spremljeni broj klikova iz localStorage-a
  // Ako podatak ne postoji, postavlja vrijednost na 0
  let count = Number(localStorage.getItem("igClicks")) || 0;

  // Ispisuje početni broj klikova na stranici
  igCount.textContent = "Klikovi na Instagram: " + count;

  // Dodaje osluškivač događaja na klik Instagram linka
  igLink.addEventListener("click", function () {

    // Povećava broj klikova za 1
    count = count + 1;

    // Sprema novi broj klikova u localStorage
    localStorage.setItem("igClicks", count);

    // Ažurira tekst na stranici s novim brojem klikova
    igCount.textContent = "Klikovi na Instagram: " + count;
  });

});

