import "./style.css";
import { generateHomePage } from "./home.js";
import { generateMenuPage } from "./menu.js";
import { generateContactPage } from "./contact.js";

// Page load
generateHomePage();

const contentDiv = document.querySelector("div#content");
const homeTab = document.querySelector("#home-button");
const menuTab = document.querySelector("#menu-button");
const contactTab = document.querySelector("#contact-button");
homeTab.addEventListener("click", clickHomeTab);
menuTab.addEventListener("click", clickMenuTab);
contactTab.addEventListener("click", clickContactTab);

function clickHomeTab() {
  contentDiv.replaceChildren();
  generateHomePage();
}

function clickMenuTab() {
  contentDiv.replaceChildren();
  generateMenuPage();
}

function clickContactTab() {
  contentDiv.replaceChildren();
  generateContactPage();
}
