document.getElementById("clickBTN").addEventListener("click", () => {
  //* Creating Elements
  let getName = document.getElementById("name").value;
  let resultSound = document.getElementById("result");

  resultSound.innerHTML = "";

  switch (getName) {
    case "dog":
      resultSound.innerHTML += "Dog Sound: Woof/ Woof/ Woof";
      break;
    case "cat":
      resultSound.innerHTML += "Cat Sound: Mow/ Mow/ Mow";
      break;
    default:
      resultSound.innerHTML += "Don't Know That Sound?";
  }
});
