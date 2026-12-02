const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

menuButton.addEventListener("click", function () {
  navigation.classList.toggle("is-open");

  const isOpen = navigation.classList.contains("is-open");
  menuButton.setAttribute("aria-expanded", isOpen);
});
