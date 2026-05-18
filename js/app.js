
let objectives = [];

const form = document.querySelector(".objective-form");
const input = document.querySelector("#objective-input");
const list = document.querySelector("#objective-list");
const deleteCompletedButton = document.querySelector("#delete-completed");
const deleteAllButton = document.querySelector("#delete-all");

// Guardar en localStorage

function saveObjectives(){
    localStorage.setItem("objectives", JSON.stringify(objectives));
}

// Render

function renderObjectives() {
    list.innerHTML = "";
    objectives.forEach((objective, index) => {
        const li = document.createElement("li");
        li.dataset.index = index;
        li.innerHTML = `
        <label>
        <input type="checkbox">
        <span class="${objective.completed ? 'completed' : ''}">${objective.text}</span>
        </label>
        `;
        list.appendChild(li);
    })
}

// Añadir objetivo

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const newObjective = input.value;
    if (newObjective.trim() === "") {
        return;
    }
    objectives.push({
        text: newObjective,
        completed: false

    });
    saveObjectives();
    renderObjectives();
    input.value = "";
});

// Marcar como completado

list.addEventListener("change", (event) => {
    if (event.target.type === "checkbox") {
        const index = event.target.closest("li").dataset.index;
        objectives[index].completed = event.target.checked;
        saveObjectives();
        renderObjectives();
    }

});

// Eliminar completados

deleteCompletedButton.addEventListener("click", () => {
    objectives = objectives.filter(obj => !obj.completed);
     saveObjectives();
    renderObjectives();
});

// Eliminar todos

deleteAllButton.addEventListener("click", () => {
    objectives = [];
     saveObjectives();
    renderObjectives();

});




