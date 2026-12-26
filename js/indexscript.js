const BOOKS = [
  {
    id: "alma_ardente",
    titulo: "Alma Ardente",
    script: "גניזת המלח · جنيزة الملح",
    subtitulo: "O Homem em Chamas",
    ano: "2025",
    idioma: "Português",
    sinopse: "Sem Sinopse.",
    capaImagem: "assets/imgs/Alma_Ardente.jpeg",
    corCapa: "linear-gradient(160deg, #131e2c 0%, #6e5020 72%, #0b121b 100%)"
  },
  {
    id: "o_sublime",
    titulo: "O Sublime",
    script: "לילות הל · ليالي الهال",
    subtitulo: "A Canção do Leão",
    ano: "2025",
    idioma: "Português & ecos judaico-árabes",
    sinopse: "Sem sinopse",
    capaImagem: "assets/imgs/O_Sublime.jpeg",
    corCapa: "linear-gradient(160deg, #5a1118 0%, #a81e2b 65%, #0b121b 100%)"
  },
  {
    id: "a_graça_de_al-aʿlā",
    titulo: "A Graça de Al-Aʿlā",
    script: "מפת אריחים · خريطة بلاط",
    subtitulo: "O Senhor das Coisas Novas",
    ano: "2026",
    idioma: "Português",
    sinopse: "Sem Sinopse.",
    capaImagem: "assets/imgs/A_Graça_de_Al-Aʿlā.jpeg",
    corCapa: "linear-gradient(160deg, #1b3b30 0%, #2b5b4a 68%, #0b121b 100%)"
  }
  ,
  {
    id: "mapa-de-azulejos",
    titulo: "Mapa de Azulejos",
    script: "מפת אריחים · خريطة بلاط",
    subtitulo: "Geometrias do retorno e da travessia",
    ano: "2026",
    idioma: "Edição bilíngue",
    sinopse: "Estrofes curtas que leem o mar Mediterrâneo como um pátio aberto entre Alexandria, Beirute e Safed.",
    capaImagem: "capas/mapa-de-azulejos.jpg",
    corCapa: "linear-gradient(160deg, #1b3b30 0%, #2b5b4a 68%, #0b121b 100%)"
  }
];

const POEMS = [
  {
    id: "p1",
    bookId: "geniza-do-sal",
    titulo: "O Pátio das Romãs",
    versos: "Sob o toldo de linho gasto,\navó conta o preço do pão e das estrelas.\nNa língua da casa, o sal ainda lembra o rio."
  },
  {
    id: "p2",
    bookId: "noites-de-cardamomo",
    titulo: "Chá na Hora do Oud",
    versos: "Uma vagem aberta no cobre quente,\num quarto que não cabe em fronteira,\ne o som de cordas afinando o escuro."
  },
  {
    id: "p3",
    bookId: "mapa-de-azulejos",
    titulo: "Estrela de Oito Pontas",
    versos: "Onde o azul encontra o ocre,\nnão há margem que não seja ponte:\ncada esquina guarda o nome de quem partiu."
  }
];

let currentBookIndex = 0;
let activeFilter = "todos";

const slideConteudo = document.getElementById("slideConteudo");
const indicadores = document.getElementById("indicadores");
const gradePoemas = document.getElementById("gradePoemas");
const filtrosLivro = document.getElementById("filtrosLivro");
const campoBusca = document.getElementById("campoBusca");
const modal = document.getElementById("modalLeitor");

function renderCarousel() {
  const book = BOOKS[currentBookIndex];
  slideConteudo.innerHTML = `
    <div class="capa-livro" style="background: ${book.corCapa};">
      <img
        class="capa-foto"
        src="${book.capaImagem}"
        alt="Capa do livro ${book.titulo}"
        onerror="this.classList.add('sem-foto')"
      />
      <div class="capa-arco"></div>
    </div>
    <div>
      <div class="livro-meta">
        <span class="tag">${book.ano}</span>
        <span class="tag">${book.idioma}</span>
      </div>
      <h3 class="livro-titulo">${book.titulo}</h3>
      <p class="livro-sub">${book.subtitulo}</p>
      <p class="livro-sinopse">${book.sinopse}</p>
      <div class="livro-acoes">
        <button class="btn btn-ouro" type="button" onclick="filtrarPorLivro('${book.id}')">Ler poemas deste livro</button>
      </div>
    </div>
  `;

  indicadores.innerHTML = BOOKS.map((b, i) => `
    <button class="ponto ${i === currentBookIndex ? "ativo" : ""}" type="button"
      aria-label="Ir para ${b.titulo}" onclick="irParaLivro(${i})"></button>
  `).join("");
}

function irParaLivro(index) {
  currentBookIndex = (index + BOOKS.length) % BOOKS.length;
  renderCarousel();
}

function filtrarPorLivro(bookId) {
  activeFilter = bookId;
  renderFiltros();
  renderPoemas();
  document.getElementById("poemas").scrollIntoView({ behavior: "smooth" });
}

function renderFiltros() {
  const botoes = [
    `<button class="btn filtro-btn ${activeFilter === "todos" ? "ativo" : ""}" type="button" onclick="filtrarPorLivro('todos')">Todos</button>`,
    ...BOOKS.map(b => `
      <button class="btn filtro-btn ${activeFilter === b.id ? "ativo" : ""}" type="button" onclick="filtrarPorLivro('${b.id}')">${b.titulo}</button>
    `)
  ];
  filtrosLivro.innerHTML = botoes.join("");
}

function renderPoemas() {
  const termo = campoBusca.value.trim().toLowerCase();
  const filtrados = POEMS.filter(p => {
    const bateLivro = activeFilter === "todos" || p.bookId === activeFilter;
    const bateBusca = !termo || p.titulo.toLowerCase().includes(termo) || p.versos.toLowerCase().includes(termo);
    return bateLivro && bateBusca;
  });

  if (!filtrados.length) {
    gradePoemas.innerHTML = `<p style="color: var(--aco-claro);">Nenhum poema encontrado para esse filtro.</p>`;
    return;
  }

  gradePoemas.innerHTML = filtrados.map(p => {
    const livro = BOOKS.find(b => b.id === p.bookId) || BOOKS[0];
    return `
      <article class="cartao-poema">
        <div>
          <div class="poema-livro">${livro.titulo}</div>
          <h3 class="poema-titulo">${p.titulo}</h3>
          <p class="poema-trecho">${p.versos}</p>
        </div>
        <div>
          <button class="btn" type="button" onclick="abrirLeitor('${p.id}')">Ler inteiro</button>
        </div>
      </article>
    `;
  }).join("");
}

function abrirLeitor(id) {
  const poema = POEMS.find(p => p.id === id);
  if (!poema) return;
  const livro = BOOKS.find(b => b.id === poema.bookId) || BOOKS[0];
  document.getElementById("modalLivro").textContent = livro.titulo;
  document.getElementById("modalTitulo").textContent = poema.titulo;
  document.getElementById("modalVersos").textContent = poema.versos;
  modal.showModal();
}

document.getElementById("btnAnterior").addEventListener("click", () => irParaLivro(currentBookIndex - 1));
document.getElementById("btnProximo").addEventListener("click", () => irParaLivro(currentBookIndex + 1));
document.getElementById("fecharModal").addEventListener("click", () => modal.close());
campoBusca.addEventListener("input", renderPoemas);

document.getElementById("carrossel").addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") irParaLivro(currentBookIndex - 1);
  if (e.key === "ArrowRight") irParaLivro(currentBookIndex + 1);
});

renderCarousel();
renderFiltros();
renderPoemas();