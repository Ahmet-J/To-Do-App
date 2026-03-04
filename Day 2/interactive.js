const inputbox = document.getElementById('input-box');
const listcontainer = document.getElementById('list-container');

// add task
function addtask(){
    if(inputbox.value === ''){
        alert('you must write something!!!');
    } else{
        let li = document.createElement('li');
        li.innerHTML = inputbox.value;
        listcontainer.appendChild(li);
        let span = document.createElement('span')
        span.innerHTML = '\u00d7'
        li.appendChild(span)
    }
    inputbox.value = ''
     savedata()
}


// check task, then remove it
listcontainer.addEventListener("click", function(e){
    if(e.target.tagName === 'LI' ){
        e.target.classList.toggle('checked')
        savedata()
        
    } else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
         savedata()
    }
}, false)


// save data
function savedata(){
    localStorage.setItem('data', listcontainer.innerHTML)
    
}

// get data
function showddata(){
    listcontainer.innerHTML = localStorage.getItem('data')
}
showddata()