function Livro(titulo, escritor, anoPublicacao) {
    this.titulo = titulo;
    this.escritor = escritor;
    this.anoPublicacao = anoPublicacao;
}


//classes filha 
function Manga(titulo, escritor, anoPublicacao, volume, genero, emAndamento) {
    Livro.call(this, titulo, escritor, anoPublicacao);

    this.volume = volume;
    this.genero = genero;
    this.emAndamento = emAndamento;

}

function Terror(titulo, escritor, anoPublicacao, capitulos, tipoTerror, classificacao) {
    Livro.call(this, titulo, escritor, anoPublicacao);

    this.capitulos = capitulos;
    this.tipoTerror = tipoTerror;
    this.classificacao = classificacao;

}

const manga1 = new Manga("Dorohedoro", "Q-hayashida", 2000, 27, "shounen", "sim");
const terror1 = new Terror("It", "stphen king", 1986, 1104, "psicologico", "17+");
const manga2 = new Manga("Bestiarius", " Masasumi Kakizaki", 2011, 7, "Shonen", "nao");
const terror2 = new Terror("Drácula", "Bram Stoker", 1897, 434, "gótico vitoriano", "14+");

console.log(manga1);
console.log(manga2);
console.log(terror1);
console.log(terror2);
