
async function foo(){
        const greeting = await fetch('http://localhost:5000/tervehtija');
        const text = await greeting.text();
        do_paragraph(text)
    
    }

function lopeta(syy, boxSelector) {
    document.querySelector('.game_text').textContent = syy;
    const box = document.querySelector(boxSelector);
    box.innerHTML = '';
    const linkki = document.createElement('a');
    linkki.href = '/static/lopetus.html?syy=' + encodeURIComponent(syy);
    linkki.className = 'JatkaLoppuunButton';
    linkki.textContent = 'Jatka';
    box.appendChild(linkki);
}

function kysymys(kysymys, boxSelector) {
    document.querySelector('.game_text').textContent = kysymys;
    box = document.querySelector(boxSelector);
    const kylla = document.createElement('a');
    kylla.textContent = 'kylla';
    kylla.href = '#';
    kylla.className = 'lapioButton';
    box.appendChild(kylla);
    const ei = document.createElement('a');
    ei.textContent = 'ei';
    ei.href = '#';
    ei.className = 'lapioButton';
    box.appendChild(ei);
}

const button = document.getElementById('gameButton1');
if (button) {
    button.addEventListener('click', function () {
    lopeta('Sinut tyrmättiin ja elämäsi on ohi', '.lopetusButtonBox');
    });
}

const lopetus = document.getElementById('game2Button1');
if (lopetus) {
    lopetus.addEventListener('click', function () {
    lopeta('Juoksit mereen ja hukuit.', '.lopetusButtonBox2');
    });
}

const Lapio = document.getElementById('gameButton2');
if (Lapio) {
    Lapio.addEventListener('click', function () {
        kysymys('Baarin vieressä on lapio, otatko sen mukaasi?', '.LapioKysymys');
});
}