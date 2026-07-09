let users = [
  {
    name: "Raj Sharma",
    pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWMO8bSBs6UNeBIjOLf1pcYh-77r8x9EC124PHnSliTQ&s=10",
    bio: "Full Stack Developer",
  },
  {
    name: "Aman Verma",
    pic: "https://randomuser.me/api/portraits/men/1.jpg",
    bio: "Frontend Developer",
  },
  {
    name: "Priya Singh",
    pic: "https://randomuser.me/api/portraits/women/2.jpg",
    bio: "UI/UX Designer",
  },
  {
    name: "Rohit Kumar",
    pic: "https://randomuser.me/api/portraits/men/3.jpg",
    bio: "Backend Developer",
  },
  {
    name: "Priya Patel",
    pic: "https://randomuser.me/api/portraits/women/4.jpg",
    bio: "React Developer",
  },
  {
    name: "Arjun Mehta",
    pic: "https://randomuser.me/api/portraits/men/5.jpg",
    bio: "MERN Stack Developer",
  },
  {
    name: "Sneha Gupta",
    pic: "https://randomuser.me/api/portraits/women/6.jpg",
    bio: "Software Engineer",
  },
];

let container = document.querySelector(".container");

function showUsers(arr) {
  arr.forEach(function (user) {
    let card = document.createElement("div");
    card.classList.add("card");

    let img = document.createElement("img");
    img.src = user.pic;
    img.alt = user.name;
    img.classList.add("bg-img");

    let blurredLayer = document.createElement("div");
    blurredLayer.classList.add("blurred-layer");

    let content = document.createElement("div");
    content.classList.add("content");

    let h3 = document.createElement("h3");
    h3.textContent = user.name;

    let p = document.createElement("p");
    p.textContent = user.bio;

    content.appendChild(h3);
    content.appendChild(p);

    blurredLayer.appendChild(content);

    card.appendChild(img);
    card.appendChild(blurredLayer);

    container.appendChild(card);



  });
}

showUsers(users);

let inp = document.querySelector(".inp");

inp.addEventListener("input", function () {
  let newUser = users.filter((user) => {
    return user.name
      .toLowerCase()
      .startsWith(inp.value.toLowerCase());
  });

  container.innerHTML = "";
  showUsers(newUser);
});
