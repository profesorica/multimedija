document.addEventListener("DOMContentLoaded", function () {

  // Dohvaća sekciju s klasom "hero"
  const hero = document.querySelector(".hero");

  // Ako sekcija ne postoji, prekini
  if (!hero) return;

  // Kad miš uđe u hero sekciju
  hero.addEventListener("mouseenter", function () {
    hero.style.backgroundColor = "#1e293b"; // svjetlija nijansa
  });

  // Kad miš izađe iz hero sekcije
  hero.addEventListener("mouseleave", function () {
    hero.style.backgroundColor = ""; // vrati originalnu boju iz CSS-a
  });

});
