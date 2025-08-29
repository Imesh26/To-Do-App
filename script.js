function addTask() { //Get the text from the input box
    let input = document.getElementById("taskInput");
    let task = input.value.trim(); // remove spaces from start & End


    //Check if the input is empty
    if (task === "") {
        alert("Please Enter a Task !!");
        return; //stop here
    }

    //Create a new list item
    let li = document.createElement("li");
    li.textContent = task;

    //create a delete button
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.style.marginLeft = "10px";


    //Next when we click ❌ after remove the task
    deleteButton.onclick = function() {
        li.remove();
    };

    //Add the delete button to the task
    li.appendChild(deleteButton);

    //Add the <li> to our <ul> list
    document.getElementById("taskList").appendChild(li);

    //clear the input box for the next task
    input.value = "";
}