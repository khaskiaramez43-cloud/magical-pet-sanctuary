const API_URL = "https://6a7c649ea008c10e4cbf5512.mockapi.io/zoo";

const petsContainer = document.querySelector("#petsContainer");
const adoptBtn = document.querySelector("#adoptBtn");
const formSection = document.querySelector("#formSection");
const petForm = document.querySelector("#petForm");


adoptBtn.addEventListener("click", function () {
  formSection.classList.toggle("hidden");
});



async function getPets() {
  try {
    const response = await fetch(API_URL);

    const pets = await response.json();

    petsContainer.innerHTML = "";

    pets.forEach(function (pet) {
      showPet(pet);
    });

  } catch (error) {
    console.log("Error:", error);
  }
}



function showPet(pet) {
  const card = document.createElement("div");

  card.classList.add("pet-card");

  card.innerHTML = `
    <h3>${pet.name}</h3>

    <p>${pet.type}</p>

    <p>Color: ${pet.color}</p>

    <p>${pet.description}</p>

    <button class="release-btn">
      Release
    </button>
  `;

  const releaseButton = card.querySelector(".release-btn");

  releaseButton.addEventListener("click", function () {
    deletePet(pet.id, card);
  });

  petsContainer.appendChild(card);
}



petForm.addEventListener("submit", async function (event) {

  event.preventDefault();

  const petName = document.querySelector("#petName").value;
  const petType = document.querySelector("#petType").value;
  const petColor = document.querySelector("#petColor").value;
  const petDescription = document.querySelector("#petDescription").value;


  const newPet = {
    name: petName,
    type: petType,
    color: petColor,
    description: petDescription
  };


  try {

    const response = await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(newPet)
    });


    const addedPet = await response.json();


    showPet(addedPet);


    petForm.reset();

    formSection.classList.add("hidden");

  } catch (error) {

    console.log("Error:", error);

  }

});



async function deletePet(id, card) {

  const answer = confirm("Do you want to release this pet?");

  if (answer === false) {
    return;
  }


  try {

    await fetch(API_URL + "/" + id, {
      method: "DELETE"
    });


    card.remove();


  } catch (error) {

    console.log("Error:", error);

  }

}


getPets();