document.querySelector("#js-error").innerHTML = "Javascript Toimii!!";

async function foo(){
        const greeting = await fetch('http://localhost:5000/tervehtija');
        const text = await greeting.text();
        do_paragraph(text)
    
    }