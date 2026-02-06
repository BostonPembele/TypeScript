let myTasks:string[] =[];

function addTask(task:string){
    myTasks.push(task);
    console.log("The Task " +task +" task has been added to my tasks list:");
    return myTasks.length;
}

function listAllTasks(): void{
    for(let i=0; i < myTasks.length; i++){
        console.log("Task: " +myTasks[i] + " is in my tasks left.");
    }
        
}

function deleteTask(task:string):number{
    let index:number = myTasks.indexOf(task);

    if(index !== -1){
        myTasks.splice(index, 1);
        console.log(task +" has been removed from the list");
    }
    else{
        console.log(task +" is not on my list");
    }

        return myTasks.length;
    }

addTask("Eat");
addTask("Work");
listAllTasks();
deleteTask("run");
deleteTask("Work");