import { generateHomePage } from "./home.js";
import { generateMenuPage } from "./menu.js";

// Page load
generateHomePage();

function clickHomeTab() {
  const contentDiv = document.querySelector("div#content");
  contentDiv.replaceChildren();
  generateHomePage();
}

function clickMenuTab() {
  const contentDiv = document.querySelector("div#content");
  contentDiv.replaceChildren();
  generateMenuPage();
}
