let date = new Date()
document.getElementById("date").innerHTML= date.toDateString()

const jsConfetti = new JSConfetti()

let inp = document.querySelector("input")
let container = document.getElementById("container")




function addTask(){ 
    
    //checking if task is empty
    if(inp.value.trim()=="" || inp.value.length<5){
        alert("Please write valid task")
        inp.value=""
        return;
    }


    let div = document.createElement("div")
    div.className="task"

    let completeIcon = document.createElement("img")
    completeIcon.src ="check.png"

    completeIcon.addEventListener("click", ()=>{
        jsConfetti.addConfetti()
        container.removeChild(div)
    })


    let para = document.createElement("p")
    let delIcon = document.createElement("img")
    delIcon.src = "delete.png"


    

    delIcon.addEventListener("click", ()=>{
        container.removeChild(div)
    })

    para.innerHTML = inp.value.trim()

    div.appendChild(completeIcon)
    div.appendChild(para);
    div.appendChild(delIcon)


    container.appendChild(div)
    inp.value=""
}


