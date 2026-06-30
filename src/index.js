import { generateHomePage } from "./home.js";
import { generateMenuPage } from "./menu.js";

// Page load
generateHomePage();

const contentDiv = document.querySelector("div#content");
const homeTab = document.querySelector("#home-button");
const menuTab = document.querySelector("#menu-button");
const contactTab = document.querySelector("#contact-button");
homeTab.addEventListener("click", clickHomeTab);
menuTab.addEventListener("click", clickMenuTab);

function clickHomeTab() {
  contentDiv.replaceChildren();
  generateHomePage();
}

function clickMenuTab() {
  contentDiv.replaceChildren();
  generateMenuPage();
}
