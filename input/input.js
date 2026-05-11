//run-btn

let run_btn=document.getElementById("run-btn");

run_btn.addEventListener('click',function () {
    let html_code=document.getElementById("html-textbox").value;
    let css_code=document.getElementById("css-textbox").value;
    let javascript_code=document.getElementById("javascript-textbox").value;

    console.log(html_code);
    console.log(css_code);
    console.log(javascript_code);
})