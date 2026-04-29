let frases = [
    "Nunca subestime o poder do trabalho em equipe - halo 3";
    "o aço ganha as batalhas, o ouro ganha a guerra - Davion dota 2";
    "Grandes poderes trazem grandes responsabilidades - Spider-Man";
    "Não há vitória sem sacrifício- Call of Duty";
    "Faça ou não faça, tentativa não existe - LEGO Star Wars";
    "Nada é verdade, tudo é permitido - Assassin’s Creed";
    "A guerra nunca muda - Fallout";
    "O mundo precisa de heróis - Overwatch";
    "A vingança é um prato que se serve frio - God of War";
    "É perigoso ir sozinho, leve isto - The Legend of Zelda";
    "Não confie em ninguém - Resident Evil";
    "O destino está em suas mãos - Detroit: Become Human";
    "Cada escolha tem uma consequência - The Witcher 3";
    "A escuridão revela a verdade - Alan Wake";
    "A guerra revela quem você realmente é - Battlefield";
    "Nem todos os monstros são ruins - The Witcher";
    "vc não vai comprar o jogo?, ENTÃO VOU SAIR DA CALL😤!! - phcr107245"
]

let cliques = 0;

function gerarFrases(){

    let indice = Math.floor(Math.random() * frases.length);

    let fraseEscolhida = frases[indice];

    cliques = cliques+1;

    document.getElementById("frase").innerText = "frases geradas: "+cliques;

    document.getElementById("contador").innerText = "Frases geradas: "+cliques;
}