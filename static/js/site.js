document.addEventListener("DOMContentLoaded", () => {
  const html = document.querySelector("html");

  let darkMode = matchMedia("(prefers-color-scheme: dark)").matches;

  const themeToggleButton = document.getElementById("theme-toggle");
  const themeToggleIconClassList = themeToggleButton.querySelector("i").classList;

  if (darkMode) {
    themeToggleIconClassList.remove("fa-sun");
    themeToggleIconClassList.add("fa-moon");
  }

  themeToggleButton.addEventListener("click", (event) => {
    darkMode = !darkMode;

    if (darkMode) {
      html.setAttribute("data-theme", "dark");
      themeToggleIconClassList.remove("fa-sun");
      themeToggleIconClassList.add("fa-moon");
    } else {
      html.setAttribute("data-theme", "light");
      themeToggleIconClassList.remove("fa-moon");
      themeToggleIconClassList.add("fa-sun");
    }
  });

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
