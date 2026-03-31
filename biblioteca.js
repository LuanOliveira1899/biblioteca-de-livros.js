const biblioteca = new Map();

biblioteca.set(1, { titulo: "Dom Casmurro", autor: "Machado de Assis" });
biblioteca.set(2, { titulo: "1984", autor: "George Orwell" });
biblioteca.set(3, { titulo: "O Hobbit", autor: "J.R.R. Tolkien" });
biblioteca.set(4, { titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien" });
biblioteca.set(5, { titulo: "A Revolução dos Bichos", autor: "George Orwell" });
biblioteca.set(6, { titulo: "Capitães da Areia", autor: "Jorge Amado" });
biblioteca.set(7, { titulo: "A Culpa é das Estrelas", autor: "John Green" });

function buscarLivro() {
  const id = Number(document.getElementById("idLivro").value);
  const resultado = document.getElementById("resultado");

  if (biblioteca.has(id)) {
    const livro = biblioteca.get(id);
    resultado.innerHTML = `Título: ${livro.titulo} | Autor: ${livro.autor}`;
  } else {
    resultado.innerHTML = "Livro não encontrado";
  }
}
