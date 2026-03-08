let input=document.getElementById("taskInput");
let tasklist=document.getElementById("tasklist");
// show saved tasks after refresh
function showtask(){
    tasklist.innerHTML=localStorage.getItem("tasks");
}
showtask();
// add task
function addtask(){
    if(input.value === ""){
        alert("please enter a task ");
        return;
    }
    
    let li=document.createElement("li");
    li.innerText=input.value;
    // complete task
    li.addEventListener("click",function(){
        li.style.textDecoration="line-through";
        savedata();

    });
    // delete button
    let delbtn=document.createElement("button");
    delbtn.innerText="❌";
    delbtn.addEventListener("click",function(e){
        e.stopPropagation();
        li.remove();
        savedata();
    });
    li.appendChild(delbtn);
    tasklist.appendChild(li);
    input.value="";
    savedata();
}
// save tasks 
function savedata(){
    localStorage.setItem("tasks",tasklist.innerHTML);
}
// enter key add
input.addEventListener("keyup",function(event){
    if(event.key === "enter"){
        addtast();
    }
});
