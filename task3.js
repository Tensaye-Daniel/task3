let students =[];
const input= document.getElementById("studentname");
const button = document.getElementById("addbtn");
const list = document.getElementById("studentlist");
button.addEventListener("click",function(){
    const name = input.value.trim();
    if (name === ""){
        alert(
        "Please enter a name!");
        return; 
    }
    students.push(name);
    input.value="";
    displaystudent();

});
function displaystudent(){
    list.innerHTML="";
    students.forEach(function(student)
    {
        const li=
        document.createElement("li");
        li.textContent=student;
        list.appendChild(li);
    }
)
}