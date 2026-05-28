let punkti = 0;
let minutes = 0;

const event = document.getElementById("event");
const poga = document.getElementById("poga");
const punktuSkaits = document.getElementById("punkti");
const teksts = document.getElementById("laiks");
const nav = document.getElementById("nav");


poga.addEventListener("click", function() {
    punkti++;
    punktuSkaits.innerText = punkti;
});

setInterval(function() {
    minutes++;
    teksts.innerText = "Pagāja minūtes: " + minutes;

    if (minutes === 1) {
        paradadEvent("Aiziet uz slimnīcu", 5);
    }
    if (minutes === 3) {
        paradadEvent("Aizbraukt ceļojumā", 10);
    }

}, 10000);

function paradadEvent(nosaukums, izmaksas) {
    event.innerText = nosaukums + " - " + izmaksas + " punkti";

    const apmaksatPoga = document.createElement("button");
    apmaksatPoga.innerText = "Apmaksāt (" + izmaksas + " punkti)";

    
    apmaksatPoga.addEventListener("click", function() {
        if (punkti < izmaksas) {
            nav.innerText = "Nepietiek punktu!";
            event.appendChild(apmaksatPoga);
            return;
        }

        nav.innerText = "";
        punkti -= izmaksas;
        punktuSkaits.innerText = punkti;
        event.innerHTML = "";
    });
    event.appendChild(apmaksatPoga);
}