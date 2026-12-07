const JOGOS = document.getElementById("jogos")
const SERIES = document.getElementById("series")
const FILMES = document.getElementById("filmes")

const IJ = document.getElementById("ij")
const IS = document.getElementById("is")
const IF = document.getElementById("if")

const PJ = document.getElementById("pj")
const PS = document.getElementById("ps")
const PF = document.getElementById("pf")
const LT = document.getElementById("lt")

const BJOGOS = document.getElementById("bj")
const BSERIES = document.getElementById("bs")
const BFILMES = document.getElementById("bf")

const BTN_SALVAR =document.getElementById("btn-salvar")
const BTN_CARREGAR =document.getElementById("btn-carregar")




BJOGOS.addEventListener("click", function(){
    PJ.vaule = PJ.vaule + IJ + ", "
    PJ.textContent = PJ.textContent + IJ.value + ", "
})
BSERIES.addEventListener("click", function(){
    PS.vaule = PS.vaule + IS + ", "
    PS.textContent = PS.textContent + IS.value + ", "
})
BFILMES.addEventListener("click", function(){
    PF.vaule = PF.vaule + IF + ", "
    PF.textContent = PF.textContent + IF.value + ", "
})
LT.addEventListener("click", function(){
    PF.vaule = ""
    PF.textContent = ""
    PS.vaule = ""
    PS.textContent = ""
    PJ.vaule = ""
    PJ.textContent = ""
})
