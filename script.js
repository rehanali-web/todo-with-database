function addTask() {

    var input = document.getElementById("taskInput");
    var text = input.value;

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    database.ref("tasks").push({
        text: text,
        completed: false
    });

    input.value = "";
}


database.ref("tasks").on("value", function(snapshot) {

    var list = document.getElementById("taskList");
    list.innerHTML = "";

    snapshot.forEach(function(childSnapshot) {

        var key = childSnapshot.key;
        var data = childSnapshot.val();

        list.innerHTML +=
        "<li>" +
            "<div class='task-left'>" +
                "<input type='checkbox' " + (data.completed ? "checked" : "") +
                " onclick=\"completeTask('" + key + "', " + data.completed + ")\">" +
                "<span class='" + (data.completed ? "completed" : "") + "'>" +
                    data.text +
                "</span>" +
            "</div>" +
            "<button class='delete-btn' onclick=\"deleteTask('" + key + "')\">Delete</button>" +
        "</li>";
    });
});


function completeTask(key, status) {
    database.ref("tasks/" + key).update({
        completed: !status
    });
}


function deleteTask(key) {
    database.ref("tasks/" + key).remove();
}