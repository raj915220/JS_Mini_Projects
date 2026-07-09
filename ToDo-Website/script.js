const input = document.getElementById("input");
const button = document.querySelector("button");
const taskList = document.getElementById("taskList");

button.addEventListener("click", function () {
  const text = input.value.trim();

  if (text === "") {
    alert("Enter the task");
    input.focus();
    return;
  }

  const div = document.createElement("div");
  div.innerHTML = `${text}
     <button class="btn">Delete</button>`;

  div.style.color = "white";

  taskList.appendChild(div);

  input.value = "";
  input.focus();

  const deleteBtn = div.querySelector(".btn");

  deleteBtn.addEventListener("click", function () {
    div.remove();
  });
});