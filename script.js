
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
    for(let i = 0; i < oszlop; i++){
        for(let j = 0; j < sor; j++){
            div_aknamezo.appendChild(aknamezo_div(i,j));
        }
    }
}

function hany_szomszedos_akna_van_itt(akna_map, j, i){
    let db = 0;
    if(0<=j-1 && akna_map[j-1][i]===1 ){
        db++;
    }
    if(0<=j+1 && akna_map[j+1][i]===1 ){
        db++;
    }
    if(0<=i-1 && akna_map[j][i-1]===1 ){
        db++;
    }
    if(0<=i+1 && akna_map[j][i+1]===1 ){
        db++;
    }

    if(0<=j+1 && 0<=i-1 && akna_map[j+1][i-1]===1 ){
        db++;
    }
    if(0<=j+1 && 0<=i+1 && akna_map[j+1][i+1]===1 ){
        db++;
    }
    if(0<=j-1 && 0<=i-1 && akna_map[j-1][i-1]===1 ){
        db++;
    }
    if(0<=j-1 && 0<=i+1 &&  akna_map[j-1][i+1]===1 ){
        db++;
    }
    return db;
}

// function hanyaknavanitt(akna_map, j, i){
//     let db = 0;

//     for(let f = -1; f <= 1;f++){
//         for(let v = -1; v <= 1;v++){
//             if( 0 <= j+f && j+F < N && 0 < i+v && i+v < M && akna_map[j+f][i+v] ===1){
//                 db ++;
//             }
//         }
//     }
//     return db;
// }

function osszes_akna_felfedese(akna_map){
        for(let j = 0; j < N; j++){
            for(let i = 0; i < M; i ++)
            {
                if(akna_map[j][i] === 1)
                {
                    let aknadiv = document.getElementById(i + "_" + j);

                    kattintott_akna.innerHTML = "&#128163;"; 
                    aknadiv.classList.add("kattintott");
                }
            }
        }
    
}

function akna_by_id(j, i){
    return document.getElementById(j + "_" + i);
}

function felfedes(akna_map, j, i){
    let szam = hany_szomszedos_akna_van_itt(akna_map, j, i);
    let aknadiv = akna_by_id(i, j);
    aknadiv.classList.add("kattintott");
    if(szam != 0){
        aknadiv.innerHTML = szam;
    } else {
        for(let f = -1; f <= 1;f++){
            for(let v = -1; v <= 1;v++){
                if( 0 <= j+f && j+f < N && 0 < i+v && i+v < M && akna_map[j+f][i+v] ===0 && !akna_by_id(j+f, i+v).classList.contains("kattintott")){
                    felfedes(akna_map, j+f, i+v);
                }
            }
        }
    }


}

function akna_balkatt(e){
    // alert("katt: " + e.target.id);
    let kattintott_akna = e.target;
    kattintott_akna.classList.add("kattintott");
    let idkod = kattintott_akna.id;
    let par = idkod.split("_");
    let i = parseInt(par[0]);
    let j = parseInt(par[1]);
    
    if(akna_map[j][i] === 1){
        kattintott_akna.innerHTML = "&#128163;"; 
        osszes_akna_felfedese(aknamap);
    } else {
        felfedes(akna_map, j, i);
    }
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
        let j = veletlen_szam(0, i-1);
        i--;
        [lista[i], lista[j]] - [lista[j], lista[i]];
    }
}

function veletlen_szam(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function hajtogatas(lista,N,M) {
    let index = 0;
    const matrix = [];
    for (let i = 0; i < N; i++) {
        let sor = [];
        for (let j = 0; j < M; j++) {
            sor.push(lista[index]);
            //sor.push(lista[i*M+j]);
            index++;
        }
        matrix.push(sor);
    }            
    return matrix;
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
const aknak_szama = 100;
const N = 30;
const M = 15;
aknadivek_letrehozasa(div_aknamezo, N, M);
let akna_map = random_map_generalasa(aknak_szama, N, M);
console.log(akna_map);