let perguntas = [
    {pergunta: "Qual é o nome deste país?",
    resp1: "Brasil", resp2: "Alemanha", resp3: "China", resp4: "Russia",
    correta: 1,
    imgNew: "/src/quiz_1.png"},
    {pergunta: "Qual é o nome deste país?",
    resp1: "Argentina", resp2: "Japão", resp3: "Togo", resp4: "Benin",
    correta: 1,
    imgNew: "/src/quiz_2.png"},
    {pergunta: "Qual é o nome deste país?",
    resp1: "Irlanda", resp2: "Inglaterra", resp3: "Coreia do Sul", resp4: "Taiwan",
    correta: 3,
    imgNew: "/src/quiz_3.png"},
]

let titulo = document.querySelector(".container-jogo .containerjogo .perguntatxt")

console.log(titulo)

let idx = 0
let acertos = 0

titulo.innerHTML = perguntas[idx].pergunta

let imageJogo = document.querySelector(".container-jogo .containerjogo .jogoimg img")
imageJogo.src = perguntas[idx].imgNew

let resp1 = document.querySelector(".container-jogo .containerjogo .opcao label")
let resp2 = document.querySelector(".container-jogo .containerjogo .opcao2 label")
let resp3 = document.querySelector(".container-jogo .containerjogo .opcao3 label")
let resp4 = document.querySelector(".container-jogo .containerjogo .opcao4 label")

resp1.innerHTML = perguntas[idx].resp1
resp2.innerHTML = perguntas[idx].resp2
resp3.innerHTML = perguntas[idx].resp3
resp4.innerHTML = perguntas[idx].resp4

let btn = document.querySelector(".container-jogo .containerjogo button")

console.log(btn)

btn.onclick = () => {
    let selectedRadio;
    let radio = document.querySelectorAll("input[type=radio]")
    for (const radioBtn of radio) {
        if (radioBtn.checked) {
            selectedRadio = radioBtn.value
            break
        }
    }

    if (selectedRadio == null) {
        alert("Você não selecionou nenhuma resposta")
        return
    } else if (selectedRadio == perguntas[idx].correta) {
        acertos++
        console.log("acertou")
    }

    idx++
    if (idx < perguntas.length) {
        titulo.innerHTML = perguntas[idx].pergunta
        imageJogo.src = perguntas[idx].imgNew
        resp1.innerHTML = perguntas[idx].resp1
        resp2.innerHTML = perguntas[idx].resp2
        resp3.innerHTML = perguntas[idx].resp3
        resp4.innerHTML = perguntas[idx].resp4

        radio.forEach((r) => {
            r.checked = false
        })
    } else {
        console.log("game end")
        alert("Jogador acertou " + acertos + "/" + perguntas.length)
    }
}

// cadastro

let guardar = []

let btnCadastro = document.querySelector(".container-cadastro .containerbtncadastro button")
console.log(btnCadastro)
let cadastroinput = document.getElementsByClassName("cadastroinput")[0]

btnCadastro.onclick = () => {
    console.log("clicou")
    guardar.push(cadastroinput.value)
    console.log(guardar)
}