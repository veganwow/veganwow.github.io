document.addEventListener("DOMContentLoaded", () => {
  const navbarBurgers = Array.prototype.slice.call(document.querySelectorAll(".navbar-burger"), 0);

  navbarBurgers.forEach(el => {
    el.addEventListener("click", () => {
      const target = document.getElementById(el.dataset.target);

      el.classList.toggle("is-active");
      target.classList.toggle("is-active");
    });
  });

  const guilds = {};

  guilds.forever = new DataTable("#guilds-forever", {
    layout: {
        topStart: null,
        topEnd: null,
        bottomStart: null,
        bottomEnd: null,
    },
    order: [
      [1, "desc"],
      [2, "asc"],
      [3, "asc"],
    ],
  });
});
