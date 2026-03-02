  document.addEventListener("DOMContentLoaded", () => {
    const burger = document.querySelector(".main-nav .navbar-burger");
    const menu = document.getElementById(burger.dataset.target);
  
    burger.addEventListener("click", () => {
      burger.classList.toggle("is-active");
      menu.classList.toggle("is-active");
    });
  });
  
  