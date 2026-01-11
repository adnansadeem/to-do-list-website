const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value == '') {
        alert("You must write something")
    }
    else {
        let li = document.createElement("li"); //creates list
        li.innerHTML = inputBox.value; //for text
        listContainer.appendChild(li); //li will be displayed under list-container

        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; //to add cross icon in span tag
        li.appendChild(span) //to display span
    }
    inputBox.value = ""; //emty the input box after giving value

    saveData()  //when we add task this saveData function will be called and saves the updated content in the browser
}


//for check an uncheck after clicking, and delete the task 
listContainer.addEventListener("click", function (e) {//when we click on the container where we are storing all the task

    if (e.target.tagName == "LI") { //if we click on li
        e.target.classList.toggle("checked"); //it will check, and uncheck if it is checked

        saveData()

    }
    else if (e.target.tagName == "SPAN") { //if we click on span
        e.target.parentElement.remove(); //then it will delete parent element

        saveData()

    }
}, false);


//to display task list as it is whenever we open the browser
//this is to savedata
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}


// to display data whenever we open the website

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask()