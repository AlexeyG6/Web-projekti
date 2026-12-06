
function lopeta(syy, boxSelector) { /*funktio, joka luo lopetusnappulan. Nappula vaihtaa tekstin ja vie lopetus sivulle.*/
    const response = fetch('http://localhost:5000/tyhjenna_lista');

    document.querySelector('.game_text').textContent = syy;
    const box = document.querySelector(boxSelector);
    box.innerHTML = '';
    const linkki = document.createElement('a');
    linkki.href = '/static/lopetus.html';
    linkki.className = 'JatkaLoppuunButton';
    linkki.textContent = 'Jatka';
    box.appendChild(linkki);
}

function kysymys(kysymys, boxSelector) { /*funktio vaihtaa tekstin, ja lou 2 nappia, kyllä ja ei. kun nappulat on luotu muita nappuloita ei voi painaa.*/ 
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
function removekysymys(buttonNimi){ /*funktio poistaa kysymysnappulan*/
    document.querySelector(buttonNimi).remove();
}




const button = document.getElementById('gameButton1'); /*1 nappulan eventListener 1:llä pelisivulla, käynnistää lopetusfunktion*/
if (button) {
    button.addEventListener('click', function () {
    lopeta('Sinut tyrmättiin ja elämäsi on ohi', '.lopetusButtonBox');
    });
}

const lopetus = document.getElementById('game2Button1'); /*1 nappulan eventListener 2:llä pelisivulla, käynnistää lopetusfunktion*/
if (lopetus) {
    lopetus.addEventListener('click', function () {
    lopeta('Juoksit mereen ja hukuit.', '.lopetusButtonBox2');
    });
}

const lopetus2 = document.getElementById('game3Button1'); /*1 nappulan eventListener 3:llä pelisivulla, käynnistää lopetusfunktion*/
if (lopetus2) {
    lopetus2.addEventListener('click', function () {
    lopeta('Kävellessäsi ovesta sisään, päällesi hyökkää viisi aseistautunutta kissaa!', '.lopetusButtonBox2');
    });
}

const lopetus3 = document.getElementById('game3Button2'); /*2 nappulan eventListener 3:llä pelisivulla, käynnistää lopetusfunktion*/
if (lopetus3) {
    lopetus3.addEventListener('click', function () {
    lopeta('Katsoessasi ikkunasta ulos, päähäsi lentää kukkaruukku..', '.lopetusButtonBox2');
    });
}

function disableClass(cls){ /* kaikki buttonit classin sisäl poistetaan */
    let napit = document.querySelectorAll(cls);
    napit.forEach(function(np){
        np.remove();
    });
}

/*
Kysytään miksi tämä ei toimi

function tyhjenna(){
    const response = fetch('http://localhost:5000/tyhjenna_lista');
}

const voitto = document.getElementById('voitit1');
if(voitto){
    voitto.addEventListener('click', function(){
        tyhjenna()
        console.log("yritti tyhjentää")
        });
}
const havio = document.getElementById('havisit1');
if(havio){
    havio.addEventListener('click', function() {
        tyhjenna()
        console.log("yritti tyhjentää")
    });
}*/

const Lapio = document.getElementById('gameButton2'); /*2 nappulan eventListener 1:llä pelisivulla, käynnistää kysymysfunktion*/
if (Lapio) {
    Lapio.addEventListener('click', function () {
        disableClass('.gameButtonBox1');
        kysymys('Baarin pitäjä tarjoaa sinulle lapion, otatko sen mukaasi?', '.LapioKysymys');
        const kyllaButton = document.querySelector('.kyllaButton'); 
        if (kyllaButton) {
            kyllaButton.addEventListener('click', async function () { /*kyllä nappulan eventListener, kutsuu flask funktion, joka lisää inventaarioon lapion*/
                const response = await fetch('http://localhost:5000/lisaa_listaan/lapio');
                fetch('http://localhost:5000/saveinv');
                const data = await response.json(); 
                console.log(data.inventaario);
                console.log("testi");
                document.querySelector('.game_text').textContent = 'Sait hienon lapion';
                
                removekysymys('.kyllaButton');
                removekysymys('.eiButton');
                setTimeout(function () {
                location.href='/static/game2.html';
                }, 3000);
            });
        };
        const eiButton = document.querySelector('.eiButton'); 
        if (eiButton) {
            eiButton.addEventListener('click', async function () { /*ei nappulan eventListener, vaihtaa tekstin ja vie eteenpäin*/
                document.querySelector('.game_text').textContent = 'Kieltäydyt, ja lähdet takaisin, ja kohti länttä.';
                
                removekysymys('.kyllaButton');
                removekysymys('.eiButton');
                setTimeout(function () {
                location.href='/static/game2.html';
                }, 3000);
            });
        };
    });
    
};
const Myyjä = document.getElementById('game2Button2'); /*2 nappulan eventListener 2:llä pelisivulla, käynnistää kysymysfunktion*/
if (Myyjä) {
    Myyjä.addEventListener('click', function () {
        disableClass('.gameButtonBox2');
        kysymys('Vastaasi tulee kauppias joka yrittää myydä sinulle lapiotaan. Ostatko lapion?', '.MyyjäKysymys');
        const kyllaButton = document.querySelector('.kyllaButton');
        if(kyllaButton){
            kyllaButton.addEventListener('click', async function () { /*kyllä nappulan eventListener, kutsuu flask funktion, joka lisää inventaarioon lapion*/
                const response = await fetch('http://localhost:5000/lisaa_listaan/lapio');
                const data = await response.json(); 
                console.log(data.inventaario);
                console.log("testi");
                document.querySelector('.game_text').textContent = 'Sait hienon lapion';
                
                removekysymys('.kyllaButton');
                removekysymys('.eiButton');
                
                const inv = await fetch('http://localhost:5000/invreturn');
                const dt = await inv.json();
                console.log(dt);
                if(dt.length>=2){ /*jos lapioita on 2, pelaaja häviää */
                    document.querySelector('.game_text').textContent='Kaadut kahden lapion painosta, ja lyöt pääsi kiveen'
                    const r = fetch('http://localhost:5000/tyhjenna_lista');
                    setTimeout(function () {
                        location.href ='/static/lopetus.html';
                    }, 3000);
                }
                else{
                    document.querySelector('.game_text').textContent='Lähdet kohti länttä';
                    setTimeout(function () {
                        location.href='/static/game3.html';
                    }, 3000);
                }
            });
        }
        const eiButton = document.querySelector('.eiButton');
        if (eiButton) {
            eiButton.addEventListener('click', async function () { /*ei nappulan eventListener, vaihtaa tekstin ja vie eteenpäin*/
            document.querySelector('.game_text').textContent = 'Kieltäydyt, ja lähdet takaisin, ja kohti länttä.';
            
            removekysymys('.kyllaButton');
            removekysymys('.eiButton');
            setTimeout(function () {
            location.href='/static/game3.html';
            }, 3000);
            });
        };  
    });
}
const kuoppa = document.getElementById('game3Button3'); /* 3 nappulan eventListener 3:llä pelisivulla, testaa onko pelaajalla lapiota, jos ei pelaaja siirretään häviö ruutuun. jos löytyy peli jatkuu */
if(kuoppa){
    kuoppa.addEventListener('click', async function(){
        disableClass('.gameButtonbox3');
        const inv = await fetch('http://localhost:5000/invreturn');
        const dt = await inv.json();
        if(dt.length==1){
            document.querySelector('.game_text').textContent = 'Kaivat lapiolla maata. Löysit pussin kuivattua kalaa';
            setTimeout(function () {
            location.href='/static/game4.html';
            }, 3000); 
        }
        else{
            const response = fetch('http://localhost:5000/tyhjenna_lista');
            document.querySelector('.game_text').textContent = 'Yrität kaivaa maata käsilläsi tuloksetta, kissat syövät sinut';
            setTimeout(function (){
                location.href='/static/lopetus.html';
            },3000);
        }
    });
}   

const Kalapussi = document.getElementById('game4Button1'); /*nappula luo kyllä ja ei nappulat, kyllä vie voitto ruutuun ja ei häviö ruutuun */
if (Kalapussi) {
    Kalapussi.addEventListener('click', function () {
        disableClass('.gameButtonBox4');
        kysymys('Aseistuneet kissat hyökkäävät, annatko niille pussin kuivattua kalaa?', '.KalapussiKysymys');
        const kyllaButton = document.querySelector('.kyllaButton'); 
        const response = fetch('http://localhost:5000/tyhjenna_lista');
        if (kyllaButton) {
            kyllaButton.addEventListener('click', function () {
                document.querySelector('.game_text').textContent = 'Kissat ovat tyytyväisiä ja antavat sinun olla';
                
                removekysymys('.kyllaButton');
                removekysymys('.eiButton');
                setTimeout(function () {
                location.href='/static/voitto.html';
                }, 3000);
            });
        };
        
        const eiButton = document.querySelector('.eiButton');
        if (eiButton) {
            eiButton.addEventListener('click', function () {
            document.querySelector('.game_text').textContent = 'Söit kalat itse, nälkäiset kissat syövät sinut';
            
            removekysymys('.kyllaButton');
            removekysymys('.eiButton');
            setTimeout(function () {
            location.href='/static/lopetus.html';
            }, 3000);
            });
        };  
    });
};

