const input=document.querySelector("#input");
const addBtn=document.querySelector("#add-button");
const taskList=document.querySelector(".task-list");

function addTask(){
   if (input.value.trim() === "") return;
   let task=document.createElement("li");
   task.textContent = input.value.trim();

   const delBtn=document.createElement("button");
   delBtn.textContent="Delete";
   task.appendChild(delBtn);

   delBtn.addEventListener("click", function(){
       delBtn.parentElement.remove();
    });

    taskList.appendChild(task);
    input.value="";
}

addBtn.addEventListener("click" , function(){
     addTask();
});

input.addEventListener("keydown", function(event){
       if(event.key==="Enter")
         addTask();
     });


