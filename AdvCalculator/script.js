let display = document.getElementById("data");

function num(value) {
  if (value === "AC") {
    display.value = " ";
  } else if (value === "=") {
    try {
      if (display.value === "") {
        throw new Error("Please enter the number");
      }
      display.value = eval(display.value);
    } catch (error) {
      display.value = "Error";
      alert("Invalid Expression", error.message);
    }
  } else if (value === "X") {
    display.value = display.value.slice(0 - 1);
  } else {
    display.value += value;
  }
}
