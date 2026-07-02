export const generateMenuPage = () => {
  const contentDiv = document.querySelector("div#content");

  const header = document.createElement("h1");
  header.textContent = "Menu";
  header.classList.add("content-header");

  const beverageHeader = document.createElement("h2");
  beverageHeader.textContent = "Beverages";
  beverageHeader.classList.add("section-header");
  const beverageSection = document.createElement("section");
  beverageSection.classList.add("section", "beverage-section");

  const shoey = document.createElement("div");
  const shoeyHeader = document.createElement("h3");
  shoeyHeader.textContent = "Shoey";
  const shoeyDesc = document.createElement("p");
  shoeyDesc.textContent =
    "The classic Australian shoey! Does contain alcohol. Must be 21+ years of age to order.";
  const shoeyPrice = document.createElement("p");
  shoeyPrice.textContent = "$5.99";
  shoey.appendChild(shoeyHeader);
  shoey.appendChild(shoeyDesc);
  shoey.appendChild(shoeyPrice);
  beverageSection.appendChild(shoey);

  const sideHeader = document.createElement("h2");
  sideHeader.textContent = "Sides";
  const sideContainer = document.createElement("div");

  const sock = document.createElement("div");
  const sockHeader = document.createElement("h3");
  sockHeader.textContent = "Sock";
  const sockDesc = document.createElement("p");
  sockDesc.textContent =
    "Made to order and previously seasoned! We aren't sure whose sock it is, but we do know it has been inside of the boot before!";
  const sockPrice = document.createElement("p");
  sockPrice.textContent = "$3.99";
  sock.appendChild(sockHeader);
  sock.appendChild(sockDesc);
  sock.appendChild(sockPrice);
  sideContainer.appendChild(sock);

  const mainHeader = document.createElement("h2");
  mainHeader.textContent = "Main dish";
  const mainContainer = document.createElement("div");

  const boot = document.createElement("div");
  const bootHeader = document.createElement("h3");
  bootHeader.textContent = "The Boot";
  const bootDesc = document.createElement("p");
  bootDesc.textContent =
    "Here it is! Our signature dish - the world famous Boot! Prepared by the finest chefs in the land for you and your family!";
  const bootPrice = document.createElement("p");
  bootPrice.textContent = "$21.99";
  boot.appendChild(bootHeader);
  boot.appendChild(bootDesc);
  boot.appendChild(bootPrice);
  mainContainer.appendChild(boot);

  contentDiv.appendChild(header);
  contentDiv.appendChild(beverageHeader);
  contentDiv.appendChild(beverageSection);
  contentDiv.appendChild(sideHeader);
  contentDiv.appendChild(sideContainer);
  contentDiv.appendChild(mainHeader);
  contentDiv.appendChild(mainContainer);
};
