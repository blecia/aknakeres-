
function aknamezo_div(i, j){
     let div = document.createElement("div");
            div.classList.add("aknadiv");
            //div.id =  `${i}_${j}`;
            div.id = i+"_"+j;
            div.addEventListener("click", akna_balkatt);
            div.addEventListener('contextmenu', akna_jobbkatt);
            return div;
}



/**
 * letrehozza a mezoket mint diveket
 * @param {HTMLElement} div_aknamezo
 * @param {int} sor 
 * @param {int} oszlop 
 */
function aknadivek_letrehozasa(div_aknamezo, sor, oszlop){
    for(let i = 0; i < sor; i++){
        for(let j = 0; j < oszlop; j++){
            div_aknamezo.appendChild(aknamezo_div(i,j));
        }
    }
}

function akna_balkatt(e){
    // alert("katt: " + e.target.id);
    let kattintott_akna = e.target;
    kattintott_akna.classList.add("kattintott");
}

function akna_jobbkatt(e){
    e.preventDefault();
    let kattintott_akna = e.target;
    if(kattintott_akna.innerHTML === "")
    {
        kattintott_akna.innerHTML = "&#128681;";
    } else {
            e.target.innerHTML = "";

    }
}


let div_aknamezo = document.getElementById("aknamezo");
console.log(div_aknamezo);
aknadivek_letrehozasa(div_aknamezo, 15, 30);