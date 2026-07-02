export const generateContactPage = () => {
  const contentDiv = document.querySelector("div#content");

  const header = document.createElement("h1");
  header.textContent = "Contact Us";
  header.classList.add("content-header");

  const contactContainer = document.createElement("div");
  const contactHeader = document.createElement("h3");
  contactHeader.textContent = "The Boot Man";
  const contactInfo = document.createElement("p");
  contactInfo.textContent =
    "Chef, Manager, Owner \n555-555-5555 \n realEmail@real.com";
  contactInfo.style.whiteSpace = "pre-line";
  contactContainer.appendChild(contactHeader);
  contactContainer.appendChild(contactInfo);

  contentDiv.appendChild(header);
  contentDiv.appendChild(contactContainer);
};
