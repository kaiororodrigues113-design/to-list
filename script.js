const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        const text = input.value.trim();
        if (text !== "") {
            addTask(text);
            input.value = "";
        }
    }
});

function addTask(taskText) {
    const li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <button class="remove-btn">X</button>
    `;

    li.querySelector(".remove-btn").addEventListener("click", () => {
        li.remove();
    });

    list.appendChild(li);
}
