
let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");

button.addEventListener("click", function() {

    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
    }
    else {
        let li = document.createElement("li");

        li.innerText = task;

        let deleteBtn = document.createElement("button");

        deleteBtn.innerText = "Delete";

        deleteBtn.addEventListener("click", function() {
            li.remove();
        });

        li.appendChild(deleteBtn);

        list.appendChild(li);

        input.value = "";
    }

});
