let taskForm = document.getElementById("taskForm");
let taskInput = document.getElementById("taskInput");
let taskTableBody = document.getElementById("taskTableBody");
let errorBox = document.getElementById("errorBox");


var allTaskArray = [];

let showAllTAsk = () => {
    let allTaskHTML =""
    allTaskArray.forEach(t=>(
 
 allTaskHTML +=`
  <tr>
            <td>${t.name}</td>
            <td>${t.status==0 ?`<button data-id=${t.id} class="add-task-btn"> Mark Complete </button>` : `completed`}</td>
            <td><button data-id=${t.id} class="delete-task-btn"> Delete </button></td>
          </tr>

 `
    ) )
    taskTableBody.innerHTML=allTaskHTML
}
taskForm.addEventListener('submit', function name(e) {
    e.preventDefault()

    let taskName = taskInput.value;
    if (taskInput.value.length > 0) {
        let newTask ={
            id: Date.now(),
            name: taskName,
            status: 0
        }

        allTaskArray.push(newTask)
        showAllTAsk()
         errorBox.style.display="none"
    }
    else{
        errorBox.style.display="block"
    }
})




taskTableBody.addEventListener('click', function name(e) {

let btnGotClicked=e.target.classList.contains("add-task-btn")
if (btnGotClicked) {
    let taskId = e.target.dataset.id;
    let task = allTaskArray.find((t=> t.id==taskId))
    task.status=1;
    showAllTAsk()
}
})


taskTableBody.addEventListener('click', function (e) {
    if (e.target.classList.contains("delete-task-btn")) {
        let taskId = e.target.dataset.id;
        allTaskArray = allTaskArray.filter(t => t.id !== Number(taskId));
        showAllTAsk();
    }
   
});



