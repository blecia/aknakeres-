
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

function csupanullalista(N, M) {
    let lista = [];
    for (let i = 0; i < N*M; i++) {
        lista.push(0);
    }
    return lista;
}
function lista_feltoltese_aknakkal(aknak_szama, lista)
{
     for(let i = 0; i < aknak_szama; i++){
        lista[i] = 1;
    }
}

function keveres(lista){
    let i = lista.lenght;
    while(i!=0){
        
    }
}

function hajtogatas(lista, N, M){

}

/**
 * Létrehoz egy 15x15-ös méretű mátrixot, amelyben véletlenszerűen vannak elszórva 1-esek (aknák) és 0-ák. 
 * @param {number} aknak_szama - az aknák száma
 * @returns {Array<Array<number>>} a 15x15-ös 0-1-mátrix
 */
function random_map_generalasa(aknak_szama, N, M){
    let lista = csupanullalista(N, M);
    lista_feltoltese_aknakkal(aknak_szama, lista);
    keveres(lista);
    return hajtogatas(lista, N, M);
}

let div_aknamezo = document.getElementById("aknamezo");
console.log(div_aknamezo);
aknadivek_letrehozasa(div_aknamezo, 15, 30);