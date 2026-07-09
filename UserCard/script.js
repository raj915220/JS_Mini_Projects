function getUsers() {
  const usersContainer = document.querySelector(".users");
  
  // Clear previous cards so they don't accumulate
  usersContainer.innerHTML = "";

  fetch("https://randomuser.me/api/?results=3")
    .then((raw) => raw.json())
    .then((data) => {
      data.results.forEach((users) => {
        let card = document.createElement("div");
        card.className =
          "bg-gray-900 w-80 rounded-lg shadow-lg p-6 text-center border border-gray-700";

        // Image
        let img = document.createElement("img");
        img.src = users.picture.large;
        img.alt = "Profile";
        img.className = "w-24 h-24 rounded-full mx-auto border-2 border-white";

        // Name
        let name = document.createElement("h2");
        name.className = "text-xl font-bold mt-4 text-white";
        name.textContent = users.name.first + " " + users.name.last;

        // Profession
        let profession = document.createElement("p");
        profession.className = "text-gray-400";
        profession.textContent = "Web Developer";

        // Description
        let desc = document.createElement("p");
        desc.className = "text-sm text-gray-300 mt-3";
        desc.textContent =
          "Passionate about creating responsive websites using HTML, CSS, JavaScript, React, and Tailwind CSS.";

        // Append elements
        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(profession);
        card.appendChild(desc);

        // Add card to body
        usersContainer.appendChild(card);
      });
    });
}

// Load users initially when the page loads
getUsers();

// Select the button using ID selector '#refreshBtn'
let btn = document.querySelector("#refreshBtn");
btn.addEventListener("click", function () {
  getUsers();
});

