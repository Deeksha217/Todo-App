const add=()=>{
    const taskInput=document.getElementById("taskInput");

    const task=taskInput.value;
    taskInput.value=""
    if(task !="")
    display(task)
    console.log(task)
} 
var counter=1;
    const display=(task)=>{
        const taskCont=document.getElementById("taskContainer");

        let taskId=`task${counter}`
        //creating element
        let taskBody=document.createElement('div');
        let taskName=document.createElement('p')
        let deleteIcon=document.createElement('i')
        taskBody.id=taskId;

//Assigning taks
        taskName.textContent = task 
        //adding classnames
        taskBody.classList="w-full h-8 flex justify-between item-center px-2"
        deleteIcon.classList="text-red-500 ri-delete-bin-6-line"
        //adding event listeners
        deleteIcon.addEventListener("click",()=>{console.log("deleted");
        deleteTask(taskId)
    })

    taskName.addEventListener("click",()=> {
       taskDone(taskId)
    })


        taskBody.appendChild(taskName)
        taskBody.appendChild(deleteIcon)

        taskCont.appendChild(taskBody)

        counter++;


    }
const deleteTask=(taskId)=>{
    document.getElementById(taskId).remove();
}
const taskDone=(taskId)=>{
    const task  = document.getElementById(taskId);
    const task_ptag = task.querySelector('p')
    task_ptag.classList.toggle("text-blue-500")
    task_ptag.classList.toggle("line-through")

}
