export const generateHomePage = () => {
  const contentDiv = document.querySelector("div#content");

  const header = document.createElement("h1");
  header.textContent = "The Boot";
  header.classList.add("content-header");

  const aboutSection = document.createElement("section");
  aboutSection.classList.add("section", "about-section");
  const aboutParagraph = document.createElement("p");
  aboutParagraph.textContent =
    "The boot serves the finest delicacy of all, the dish that people from all lands travel for, our world famous boot. Who knows the number of men and women who have worn it. We don't even know if people eat it? This is a once-in-a-lifetime culinary journey!";
  aboutSection.appendChild(aboutParagraph);

  const hoursSection = document.createElement("section");
  hoursSection.classList.add("section", "hours-section");
  const hoursHeader = document.createElement("h2");
  hoursHeader.textContent = "Hours";
  hoursHeader.classList.add("section-header");
  const hoursList = document.createElement("ul");
  hoursList.classList.add("hours-list");
  const sundayHours = document.createElement("li");
  sundayHours.textContent = "Sunday: 8am - 9pm";
  const mondayHours = document.createElement("li");
  mondayHours.textContent = "Monday: 6am - 10pm";
  const tuesdayHours = document.createElement("li");
  tuesdayHours.textContent = "Tuesday: 6am - 10pm";
  const wednesdayHours = document.createElement("li");
  wednesdayHours.textContent = "Wednesday: Closed*";
  const thursdayHours = document.createElement("li");
  thursdayHours.textContent = "Thursday: 6am - 10pm";
  const fridayHours = document.createElement("li");
  fridayHours.textContent = "Friday: 6am - 10pm";
  const saturdayHours = document.createElement("li");
  saturdayHours.textContent = "Saturday: 8am - 9pm";
  const wednesdayAnnotation = document.createElement("p");
  wednesdayAnnotation.textContent =
    "* Closed on Wednesday because no one should eat a boot on a Wednesday.";
  wednesdayAnnotation.classList.add("annotation");
  hoursList.appendChild(sundayHours);
  hoursList.appendChild(mondayHours);
  hoursList.appendChild(tuesdayHours);
  hoursList.appendChild(wednesdayHours);
  hoursList.appendChild(thursdayHours);
  hoursList.appendChild(fridayHours);
  hoursList.appendChild(saturdayHours);
  hoursSection.appendChild(hoursHeader);
  hoursSection.appendChild(hoursList);
  hoursSection.appendChild(wednesdayAnnotation);

  const locationSection = document.createElement("section");
  locationSection.classList.add("section", "location-section");
  const locationHeader = document.createElement("h2");
  locationHeader.textContent = "Location";
  locationHeader.classList.add("section-header");
  const locationParagraph = document.createElement("p");
  locationParagraph.textContent = "545 Boots Ln, Bootsville, TN";
  locationSection.appendChild(locationHeader);
  locationSection.appendChild(locationParagraph);

  contentDiv.appendChild(header);
  contentDiv.appendChild(aboutSection);
  contentDiv.appendChild(hoursSection);
  contentDiv.appendChild(locationSection);
};
