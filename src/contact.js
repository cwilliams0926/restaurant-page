export const generateContactPage = () => {
  const contentDiv = document.querySelector("div#content");

  const header = document.createElement("h1");
  header.textContent = "Contact Us";

  const contactContainer = document.createElement("div");
  const contactHeader = document.createElement("h3");
  contactHeader.textContent = "The Boot Man";
  const contactInfo = document.createElement("p");
  contactInfo.textContent =
    "Chef, Manager, Owner<br>555-555-5555<br>realEmail@real.com";
  contactContainer.appendChild(contactHeader);
  contactContainer.appendChild(contactInfo);

  contentDiv.appendChild(header);
  contentDiv.appendChild(contactContainer);
};
