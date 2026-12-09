// 1. LISTA DE PRODUTOS (Array de Objetos Literais)
const produtos = [
  { id: 1, nome: "Camiseta 'Vai Cair na Prova?'", preco: 49.90, imagem: "ProfWear-Designs/Produtos/Alunos/M.C.P black.jpg", descricao: "A clássica pergunta feita 5 minutos antes do sinal bater. 100% algodão." },
  { id: 2, nome: "Camiseta 'Sobrevivi ao Conselho'", preco: 54.90, imagem: "ProfWear-Designs/Produtos/Alunos/M.C.D.R black.jpg", descricao: "Para quem passou direto por média ou escapou por um décimo." },
  { id: 3, nome: "Camiseta 'Modo Recuperação'", preco: 49.90, imagem: "ProfWear-Designs/Produtos/Alunos/T.C.M.B black.jpg", descricao: "Ideal para os dias de entrega de trabalho atrasado." },
  { id: 4, nome: "Camiseta 'Esqueci o Caderno'", preco: 45.00, imagem: "ProfWear-Designs/Produtos/Alunos/E.S.U.T.G black.jpg", descricao: "Perfeita para quem só leva uma caneta emprestada na mochila." },
  { id: 5, nome: "Camiseta 'Intervalo é Vida'", preco: 49.90, imagem: "ProfWear-Designs/Produtos/Alunos/D.M.R.M black.jpg", descricao: "Homenagem ao melhor horário da grade curricular." },
  { id: 6, nome: "Camiseta 'Eu Avisei no Primeiro Dia'", preco: 59.90, imagem: "ProfWear-Designs/Produtos/Professores/M.C.P black.jpg", descricao: "Para o professor que entregou o cronograma e ninguém leu." },
  { id: 7, nome: "Camiseta 'Movido a Café e Giz'", preco: 59.90, imagem: "ProfWear-Designs/Produtos/Professores/M.C.P black.jpg", descricao: "O combustível oficial da sala dos professores." },
  { id: 8, nome: "Camiseta 'Posso Apagar o Quadro?'", preco: 54.90, imagem: "ProfWear-Designs/Produtos/Professores/M.C.P black.jpg", descricao: "A frase mais temida por quem ainda está copiando." },
  { id: 9, nome: "Camiseta 'Corrigindo Provas'", preco: 59.90, imagem: "ProfWear-Designs/Produtos/Professores/M.C.P black.jpg", descricao: "Recomendado para fins de semana com caneta vermelha." },
  { id: 10, nome: "Camiseta 'Silêncio, Pessoal!'", preco: 54.90, imagem: "ProfWear-Designs/Produtos/Professores/M.C.P black.jpg", descricao: "Ideal para acalmar a turma antes da chamada." }
];

// Array vazio para guardar o que o cliente colocar no carrinho
let carrinho = [];

// 2. PÁGINA DE CATÁLOGO (produtos.html)
let cards = document.getElementsByClassName("produto");
for (let i = 0; i < cards.length; i++) {
  let link = cards[i].getElementsByTagName("a")[0];
  let id = parseInt(link.getAttribute("href").replace("produto.html?id=", ""));
  for (let j = 0; j < produtos.length; j++) {
    if (produtos[j].id == id) {
      cards[i].getElementsByTagName("h3")[0].textContent = produtos[j].nome;
      cards[i].getElementsByClassName("preco")[0].textContent = "R$ " + produtos[j].preco.toFixed(2);
      cards[i].getElementsByTagName("img")[0].src = produtos[j].imagem;
      cards[i].getElementsByTagName("img")[0].alt = produtos[j].nome;
    }
  }
}

// 3. O catálogo agora possui um único banner de destaque.

// 4. PÁGINA DE DETALHES DO PRODUTO (produto.html)
let nomeProduto = document.getElementById("produto-nome");

if (nomeProduto != null) {
  // Pega o "?id=1" da barra de endereço e tira o "?id=" deixando só o número
  let pedacoUrl = window.location.search.replace("?id=", "");
  let idEscolhido = parseInt(pedacoUrl);

  // Se abrir a página direto sem clicar em produto, mostra o 1
  if (!idEscolhido) {
    idEscolhido = 1;
  }

  // Procura no array qual produto tem esse id
  let produtoAtual = produtos[0];
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id == idEscolhido) {
      produtoAtual = produtos[i];
    }
  }

  // Coloca os dados do produto escolhido na tela
  let caixaImg = document.getElementById("produto-imagem");
  caixaImg.firstElementChild.src = produtoAtual.imagem;
  caixaImg.firstElementChild.alt = produtoAtual.nome;
  // Troca a foto de acordo com a cor escolhida.
  let opcoesCor = document.getElementsByName("cor");
  for (let i = 0; i < opcoesCor.length; i++) {
    opcoesCor[i].addEventListener("change", function () {
      let arquivo = "black";
      if (opcoesCor[i].value == "branca") { arquivo = "white"; }
      if (opcoesCor[i].value == "azul") { arquivo = "blue"; }
      caixaImg.firstElementChild.src = produtoAtual.imagem.replace(" black.jpg", " " + arquivo + ".jpg");
    });
  }
  nomeProduto.textContent = produtoAtual.nome;
  document.getElementById("produto-descricao").textContent = produtoAtual.descricao;
  document.getElementById("produto-preco").textContent = "R$ " + produtoAtual.preco.toFixed(2);

  // Botão de adicionar ao carrinho
  let btnAdicionar = document.getElementById("btn-adicionar");
  btnAdicionar.addEventListener("click", function () {
    // Verifica qual tamanho foi marcado
    let tamanho = "";
    let radiosTamanho = document.getElementsByName("tamanho");
    for (let i = 0; i < radiosTamanho.length; i++) {
      if (radiosTamanho[i].checked == true) {
        tamanho = radiosTamanho[i].value;
      }
    }

    // Verifica qual cor foi marcada
    let cor = "";
    let radiosCor = document.getElementsByName("cor");
    for (let i = 0; i < radiosCor.length; i++) {
      if (radiosCor[i].checked == true) {
        cor = radiosCor[i].value;
      }
    }

    // Se deixou algum sem marcar, avisa com alert()
    if (tamanho == "" || cor == "") {
      alert("Escolha um tamanho e uma cor primeiro!");
    } else {
      // Cria um objeto para o item e joga no array 'carrinho'
      let item = {
        nome: produtoAtual.nome,
        preco: produtoAtual.preco,
        tamanho: tamanho,
        cor: cor
      };
      carrinho.push(item);

      // Atualiza o número do carrinho no menu
      document.getElementById("carrinho").textContent = "🛒 (" + carrinho.length + ")";
      alert("Produto adicionado ao carrinho!");
    }
  });
}

// 5. CLICAR NO ÍCONE DO CARRINHO NO MENU (Todas as páginas)
let iconeCarrinho = document.getElementById("carrinho");

iconeCarrinho.addEventListener("click", function () {
  if (carrinho.length == 0) {
    alert("Seu carrinho está vazio!");
  } else {
    let mensagem = "SEU CARRINHO:\n\n";
    let total = 0;

    for (let i = 0; i < carrinho.length; i++) {
      mensagem = mensagem + carrinho[i].nome + " (" + carrinho[i].tamanho + " / " + carrinho[i].cor + ") - R$ " + carrinho[i].preco.toFixed(2) + "\n";
      total = total + carrinho[i].preco;
    }

    mensagem = mensagem + "\nTotal: R$ " + total.toFixed(2) + "\n\nDeseja finalizar a compra?";

    let resposta = confirm(mensagem);
    if (resposta == true) {
      carrinho = [];
      iconeCarrinho.textContent = "🛒";
      alert("Compra finalizada com sucesso!");
    }
  }
});