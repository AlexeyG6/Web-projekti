
async function foo(){
        const greeting = await fetch('http://localhost:5000/tervehtija');
        const text = await greeting.text();
        do_paragraph(text)
    
    }

const button = document.getElementById('gameButton1');
button.addEventListener('click', function() {
    document.querySelector('.game_text').textContent = 'Sinut tyrmättiin ja elämäsi on ohi';
})  