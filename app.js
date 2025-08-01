function table(){
    const event = +document.getElementById("Value").value;
    const outputdiv = document.getElementById("output");

    if(isNaN(event)){
        outputdiv.innerHTML = "Please enter a valid number";
    }
    else{
let i = 1;
let result = "";
for (let i = 1; i <= 10; i++)  {
 result += `<h1> ${event} X ${i} = ${event*i}</h1>`;

}
outputdiv.innerHTML = result;
}
}
