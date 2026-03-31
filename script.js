const button = document.querySelector('.button-input')
const input = document.querySelector('.task-input')
const completelist = document.querySelector('.lista')



let myList = []
function newtask(){

    myList.push({

    tarefa: input.value,
    concluida: false


    })

    input.value = ''

    showtasks()
}

function showtasks(){

    let newdiv = ''


    myList.forEach((item, index) => {

        newdiv = newdiv + `
        
        <div class="bau ${item.concluida && "done"}">
        <img src="./img/deletar.png" alt="delet" onclick="deletlist(${index})">
            <p>${item.tarefa}</p>
         <img src="./img/certo.png" alt="certo"  onclick="completetask(${index})">
        </div>
              `
    })

    
completelist.innerHTML = newdiv

localStorage.setItem('lista', JSON.stringify(myList))
 
}

function completetask(index){
    myList[index].concluida =  !myList[index].concluida
    showtasks()

}


function deletlist(index){

myList.splice(index, 1)
showtasks()

}

function reloadtasks(){
    const tasklocalStorage = localStorage.getItem('lista')

     if(tasklocalStorage){
        myList = JSON.parse(tasklocalStorage)
    }

    showtasks()
}

reloadtasks()

button.addEventListener('click' , newtask)

