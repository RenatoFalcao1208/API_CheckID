let json1 = `{
    "id": 1,
    "nome": "Bulbasauro",
    "tipo": "Planta/Veneno",
    "cidade": "Cidade de Pallet",
    "pais": "Kanto",
    "imagem": "<img src='img/Burbasar.webp' width='200px'>",
    "link": "https://www.pokemon.com/br/pokedex/bulbasaur",
    "id2": 2,
    "nome2": "Ivysauro",
    "tipo2": "Planta/Veneno",
    "cidade2": "Cidade de Pallet",
    "pais2": "Kanto",
    "imagem2": "<img src='img/Ivysaur.png' width='200px'>",
    "link2": "https://www.pokemon.com/br/pokedex/Ivysaur",
    "id3": 3,
    "nome3": "Venosauro",
    "tipo3": "Planta/Veneno",
    "cidade3": "Cidade de Pallet",
    "pais3": "Kanto",
    "imagem3": "<img src='img/Venusauro.webp' width='500px'>",
    "link3": "https://www.pokemon.com/br/pokedex/Venosaur"
}`

//Converter o texto para STRING para JSON

let dados1 = JSON.parse(json1);

//Criar variável para o link

var link1 = `<a href="${dados1.link}">Visite a Pokedex!</a>`;
var link2 = `<a href="${dados1.link2}">Visite a Pokedex!</a>`;
var link3 = `<a href="${dados1.link3}">Visite a Pokedex!</a>`;

//FRONT-END

function valor(){
    var identificador = document.getElementById('valorDigitado').value;
    
    if (identificador == dados1.id) {

        document.getElementById('nome').innerHTML = dados1.nome;
        document.getElementById('tipo').innerHTML = dados1.tipo;
        document.getElementById('cidade').innerHTML = dados1.cidade;
        document.getElementById('pais').innerHTML = dados1.pais;
        document.getElementById('imagem').innerHTML = dados1.imagem;
        document.getElementById('link').innerHTML = link1;

    } else if(identificador == dados1.id2){

        document.getElementById('nome').innerHTML = dados1.nome2;
        document.getElementById('tipo').innerHTML = dados1.tipo2;
        document.getElementById('cidade').innerHTML = dados1.cidade2;
        document.getElementById('pais').innerHTML = dados1.pais2;
        document.getElementById('imagem').innerHTML = dados1.imagem2;
        document.getElementById('link').innerHTML = link2;

    } else if(identificador == dados1.id3){

        document.getElementById('nome').innerHTML = dados1.nome3;
        document.getElementById('tipo').innerHTML = dados1.tipo3;
        document.getElementById('cidade').innerHTML = dados1.cidade3;
        document.getElementById('pais').innerHTML = dados1.pais3;
        document.getElementById('imagem').innerHTML = dados1.imagem3;
        document.getElementById('link').innerHTML = link3;

    } else {

        document.getElementById('erro').innerHTML = "Registro Inválido"

    }

    

}
console.log(dados1)

