var myTasks = [];
function addTask(task) {
    myTasks.push(task);
    console.log(+task + "Task has been added to my tasks list:");
    return myTasks.length;
}
function listAllTasks() {
    for (var i = 0; i < myTasks.length; i++) {
        console.log("Task: " + myTasks[i] + " is in my tasks left.");
    }
}
function deleteTask() {
}
addTask("Eat");
addTask("Work");
listAllTasks();
