const guitarras = {
    "ps3": {
        nome: "PS3",
        preco: "R$ 1.200,00",
        descricao: "Um videogame bom e barato.",
        imagem: "imagems/ps3.jpg.jpg"
    },

    "xbox36": {
        nome: "Xbox360",
        preco: "R$ 1.500,00",
        descricao: "Um videogame bom e barato.",
        imagem: "imagems/xbox360.png"
    },

    "ps2": {
        nome: "PS2",
        preco: "R$ 600,00",
        descricao: "Um classico.",
        imagem: "imagems/ps2.png"
    },

    "ps1": {
        nome: "PS1",
        preco: "R$ 900,00",
        descricao: "Um classico.",
        imagem: "imagems/ps1.png"
    },

    "xbox": {
        nome: "Xbox",
        preco: "R$ 1.200,00",
        descricao: "Um classico.",
        imagem: "imagems/xbox.png"
    },
    
    "dream": {
        nome: "Dreamcast",
        preco: "R$ 1.200,00",
        descricao: "Um classico.",
        imagem: "imagems/dreamcast.png"
    },
    
};


const urlParams = new URLSearchParams(window.location.search);
const produtoId = urlParams.get('id');


const dados = guitarras[produtoId];


if (dados) {
    document.getElementById('titulo').innerText = dados.nome;
    document.getElementById('preco').innerText = dados.preco;
    document.getElementById('descricao').innerText = dados.descricao;
    document.getElementById('imagem-produto').src = dados.imagem;
    document.getElementById('imagem-produto').alt = dados.nome;
} else {
 
    console.error("Produto não encontrado!");
}