let punkti = 0;
let gadi = 0;
let gameOver = false;
let aktivaisEvents = null;
let bonus = 1;
let x = 1

const gadiTeksts = document.getElementById("gadi");
const punktuSkaits = document.getElementById("punkti");
const eventElements = document.getElementById("event");
const nav = document.getElementById("nav");
const poga = document.getElementById("poga");
const upgr = document.getElementById("upgr");

poga.addEventListener("click", function() {
    if (gameOver) return;
    punkti = punkti + bonus;
    punktuSkaits.innerText = punkti;
});

setInterval(function() {
    if (gameOver) return;

    gadi = gadi + 1;
    gadiTeksts.innerText = "Gadi: " + gadi;

    if (gadi === 1) paradadEvent("Piedzimt", 3, 2);
    if (gadi === 2) paradadEvent("Aiziet uz bērnudārzu", 60, 2);
    if (gadi === 6) paradadEvent("Aiziet uz skolu", 200, 3);
    if (gadi === 8) paradadEvent("Veselības problēmas", 100, 5);
    if (gadi === 15) paradadEvent("Pāriet uz 9 klasi", 1000, 1);
    if (gadi === 16) paradadEvent("Uzrakstīt labi eksāmenus", 2735, 2);
    if (gadi === 18) paradadEvent("Nodot uz tiesībām", 5321, 10);

    if (gadi === 6) upgradeEvent("pabeigt bērnudārzu", 10, 1);
    if (gadi === 5) upgradeEvent("Vecāki atrada darbu", 10, 5);
    if (gadi === 16) upgradeEvent("Pabeidza skolu", 10, 10);

    if (aktivaisEvents) {
        aktivaisEvents.termiņš =aktivaisEvents.termiņš - 1;
        if (aktivaisEvents.termiņš <= 0) {
            beigt();
        }
    }

    if (gadi == 90) {
        win() ;
    }


}, 6000);

function upgradeEvent(nosaukums, izmaksas, pieksaita) {
    upgr.innerText = nosaukums + " - " + izmaksas + " punkti";

    const upgradePoga = document.createElement("button");
    upgradePoga.innerText = "Pirkt (" + izmaksas + " punkti)";

    upgradePoga.addEventListener("click", function() {
        if (punkti < izmaksas) {
            nav.innerText = "Nepietiek punktu!";
            return;
        }

        punkti -= izmaksas;
        punktuSkaits.innerText = punkti;
        bonus = bonus + pieksaita;
        nav.innerText = "Tagad +" + bonus + "   punkti par klikšķi";
        upgr.innerHTML = "";
    });


    upgr.appendChild(upgradePoga);
}

function paradadEvent(nosaukums, izmaksas, termiņš) {
    aktivaisEvents = { nosaukums, izmaksas, termiņš };

    eventElements.innerText = nosaukums + " - " + izmaksas + " punkti | Laiks: " + termiņš + " gadi";

    const apmaksatPoga = document.createElement("button");
    apmaksatPoga.innerText = "Apmaksāt (" + izmaksas + " punkti)";

    apmaksatPoga.addEventListener("click", function() {
        if (punkti < izmaksas) {
            nav.innerText = "Nepietiek punktu!";
            eventElements.appendChild(apmaksatPoga);
            return;
        }

        nav.innerText = "";
        punkti -= izmaksas;
        punktuSkaits.innerText = punkti;
        eventElements.innerHTML = "";
        aktivaisEvents = null;
    });

    eventElements.appendChild(apmaksatPoga);
}

function beigt() {
    gameOver = true;
    eventElements.innerHTML = "";
    nav.innerHTML = "";

    document.body.innerHTML = `
        <div style="text-align:center; margin-top: 100px;">
            <h1>GAME OVER</h1>
            <p>Tu neapmaksāji: <b>${aktivaisEvents.nosaukums}</b></p>
            <p>Sasniegti gadi: <b>${gadi}</b></p>
            <p>Punkti: <b>${punkti}</b></p>
            <button onclick="location.reload()">Mēģināt vēlreiz</button>
        </div>
    `;
}

function win() {
    gameOver = true;
    eventElements.innerHTML = "";
    nav.innerHTML = "";

    document.body.innerHTML = `
        <div style="text-align:center; margin-top: 100px;">
            <h1>You win!!!!</h1>
            <p>Tu izdzīvoji savu labāko dzīvi.</b></p>
            <p>Sasniegti gadi: <b>${gadi}</b></p>
            <p>Punkti: <b>${punkti}</b></p>
            <button onclick="location.reload()">Sākt no sākuma</button>
        </div>
    `;
}