interface TaskManager {
    myTasks: string[];
    addTask(task: string): number;
    listAllTasks(): void;
    deleteTask(task: string): number;
}

class Tasks implements TaskManager {
    Constructor() { }

    myTasks: string[] = [];

    addTask(task: string): number {
        this.myTasks.push(task);
        console.log("The Task " + task + " task has been added to my tasks list:");
        return this.myTasks.length;
    }

    listAllTasks(): void {
        for (let i = 0; i < this.myTasks.length; i++) {
            console.log("Task: " + this.myTasks[i] + " is in my tasks left.");
        }

    }

     deleteTask(task:string):number{
    let index:number = myTasks.indexOf(task);

    if(index !== -1){
        this.myTasks.splice(index, 1);
        console.log(task +" has been removed from the list");
    }
    else{
        console.log(task +" is not on my list");
    }

        return this.myTasks.length;
    }


}

let myTodo = new Tasks();
myTodo.addTask("Sleep");
myTodo.listAllTasks();
myTodo.deleteTask("run");
myTodo.deleteTask("Sleep");

/*
sfsfsf
*/

