//dark_mode_func.js

let dark_btn=document.getElementById("dark-theme-btn");
//callbackfunction:

function cb_dark(){
    let body=document.querySelector("body");
    let myIframe=document.querySelector("#myIframe");

    // myIframe
    body.classList.toggle('target');

    // myIframe.style.backgroundColor=white;

    updatedoc();
    // p.style.backgroundColor = 
}




//add the event listener to button with the callback:

dark_btn.addEventListener("click", cb_dark);
