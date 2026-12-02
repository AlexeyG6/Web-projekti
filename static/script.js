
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
    kylla.className = 'kyllaButton';
    box.appendChild(kylla);
    const ei = document.createElement('a');
    ei.textContent = 'ei';
    ei.href = '#';
    ei.className = 'eiButton';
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
        const kyllaButton = document.querySelector('.kyllaButton'); /* en saa toimimaan flaskin kanssa. Johtuuko siitä että itse nappi luodaan vasta JS koodin jälkeen? -Arttu A*/
        if (kyllaButton) {
            kyllaButton.addEventListener('click', async function () {
            const response = await fetch('http://localhost:5000/lisaa_listaan/lapio');
            const data = await response.json();
            console.log(data.inventaario);
            console.log("testi");
            document.querySelector('.game_text').textContent = 'Sait hienon lapion';
            });
        }
        const eiButton = document.querySelector('.eiButton');
        if (eiButton) {
            eiButton.addEventListener('click', async function () {
            const response = await fetch('http://localhost:5000/lisaa_listaan/lapio');
            const data = await response.json();
            console.log(data.inventaario);
            console.log("testi");
            document.querySelector('.game_text').textContent = 'Kieltäydyt, ja lähdet takaisin, ja kohti länttä.';
            });
        }
    });
}


const Myyjä = document.getElementById('game2Button2');
if (Myyjä) {
    Myyjä.addEventListener('click', function () {
        kysymys('Vastaasi tulee kauppias joka yrittää myydä sinulle lapiotaan. Ostatko lapion?', '.MyyjäKysymys');
        const kyllaButton = document.querySelector('.kyllaButton'); /* en saa toimimaan flaskin kanssa. Johtuuko siitä että itse nappi luodaan vasta JS koodin jälkeen? -Arttu A*/
        if (kyllaButton) {
            kyllaButton.addEventListener('click', async function () {
            const response = await fetch('http://localhost:5000/lisaa_listaan/lapio');
            const data = await response.json();
            console.log(data.inventaario);
            console.log("testi");
            document.querySelector('.game_text').textContent = 'Sait hienon lapion';
            });
        }
        const eiButton = document.querySelector('.eiButton');
        if (eiButton) {
            eiButton.addEventListener('click', async function () {
            const response = await fetch('http://localhost:5000/lisaa_listaan/lapio');
            const data = await response.json();
            console.log(data.inventaario);
            console.log("testi");
            document.querySelector('.game_text').textContent = 'Kieltäydyt, ja lähdet takaisin, ja kohti länttä.';
            });
        }
    });
}

