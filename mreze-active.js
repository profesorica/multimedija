document.addEventListener("DOMContentLoaded", function () {
  // Dohvati sve linkove unutar liste .link-list (Instagram, Spotify, YouTube)
  const links = document.querySelectorAll("#mreze .link-list a");

  // Za svaki link dodaj event na klik
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      // Makni aktivno stanje sa svih linkova
      links.forEach(function (l) {
        l.classList.remove("active-link");
      });

      // Dodaj aktivno stanje samo na kliknuti link
      link.classList.add("active-link");
    });
  });
});

