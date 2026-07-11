let listaAmigos = [];
let listaEmbaralhada = [];

function adicionar(){
    listaAmigos.push(document.getElementById('nome-amigo').value);
    document.getElementById('lista-amigos').textContent = listaAmigos;
    document.getElementById('nome-amigo').value = '';
}

function sortear(){
    do {
        embaralharLista();
    } while (!validandoEmbaralhar());
    mostrarResultado();
}

function embaralharLista() {
    let copiaLista = [...listaAmigos];
    for (let i = copiaLista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copiaLista[i], copiaLista[j]] = [copiaLista[j], copiaLista[i]];
    }
    listaEmbaralhada = copiaLista;
}

function validandoEmbaralhar() {
    for (let i = 0; i < listaAmigos.length; i++) {
        if (listaAmigos[i] === listaEmbaralhada[i]) {
            return false;
        }
    }
    return true;
}

function mostrarResultado() {
    let resultado = '';
    for (let i = 0; i < listaAmigos.length; i++) {
        resultado += `${listaAmigos[i]} -> ${listaEmbaralhada[i]} <br>`
    }
    document.getElementById('lista-sorteio').innerHTML = resultado;
}

function reiniciar(){
    listaAmigos = [];
    listaEmbaralhada = [];
    document.getElementById('lista-amigos').textContent = listaAmigos;
    document.getElementById('lista-sorteio').textContent = '';
}