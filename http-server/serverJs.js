alert("Hey codpro, hello from the server");
let btn = document.createElement("button");
btn.innerText = "alert me";
document.body.append(btn);
btn.onclick = () =>{
    alert("you clicked me after render the webpage from server.")
        }