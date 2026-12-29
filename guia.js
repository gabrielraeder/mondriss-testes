// A busca, os filtros, os lugares de nascer no mapa, "onde caço" e a ficha que abre quando se chega nela. Sem isto, o resto funciona igual.
const raiz = document.body.dataset.raiz;
const simples = (texto) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const campo = document.getElementById("busca");
const lista = document.getElementById("achados");
if (campo && window.INDICE) {
  const indice = window.INDICE.map((entrada) => ({ ...entrada, nome: simples(entrada.n), tudo: simples(`${entrada.n} ${entrada.t} ${entrada.x}`) }));
  let escolhido = -1;

  const escolher = (qual) => {
    const itens = [...lista.querySelectorAll("[role=option]")];
    escolhido = itens.length ? (qual + itens.length) % itens.length : -1;
    itens.forEach((item, i) => item.setAttribute("aria-selected", i === escolhido));
    if (escolhido >= 0) {
      campo.setAttribute("aria-activedescendant", itens[escolhido].id);
      itens[escolhido].scrollIntoView({ block: "nearest" });
    } else campo.removeAttribute("aria-activedescendant");
  };
  const fechar = () => {
    lista.hidden = true;
    campo.setAttribute("aria-expanded", "false");
    escolher(-1);
  };
  const procurar = () => {
    const palavras = simples(campo.value).split(/\s+/).filter(Boolean);
    lista.replaceChildren();
    escolhido = -1;
    if (!palavras.length) return fechar();
    // Quem começa pelo que se escreveu vem antes de quem só tem no meio.
    const peso = (entrada) => (entrada.nome.startsWith(palavras[0]) ? 0 : entrada.nome.includes(palavras[0]) ? 1 : 2);
    const achados = indice
      .filter((entrada) => palavras.every((palavra) => entrada.tudo.includes(palavra)))
      .sort((a, b) => peso(a) - peso(b) || a.n.localeCompare(b.n, "pt"))
      .slice(0, 12);
    achados.forEach((entrada, i) => {
      const item = document.createElement("li");
      item.id = `achado-${i}`;
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", "false");
      const link = document.createElement("a");
      link.href = raiz + entrada.u;
      link.tabIndex = -1;
      const nome = document.createElement("span");
      nome.textContent = entrada.n;
      const onde = document.createElement("small");
      onde.textContent = [entrada.t, entrada.x].filter(Boolean).join(" · ");
      link.append(nome, onde);
      item.append(link);
      lista.append(item);
    });
    if (!achados.length) {
      const nada = document.createElement("li");
      nada.className = "nada";
      nada.textContent = "Nada com esse nome. Tente só uma parte dele.";
      lista.append(nada);
    }
    lista.hidden = false;
    campo.setAttribute("aria-expanded", "true");
  };

  campo.addEventListener("input", procurar);
  campo.addEventListener("focus", () => campo.value && procurar());
  campo.addEventListener("keydown", (tecla) => {
    if (tecla.key === "ArrowDown" || tecla.key === "ArrowUp") {
      tecla.preventDefault();
      escolher(tecla.key === "ArrowDown" ? escolhido + 1 : Math.max(escolhido, 0) - 1);
    } else if (tecla.key === "Enter") {
      lista.querySelectorAll("a")[Math.max(escolhido, 0)]?.click();
    } else if (tecla.key === "Escape") fechar();
  });
  document.addEventListener("click", (clique) => {
    if (!clique.target.closest(".busca") || clique.target.closest("#achados a")) fechar();
  });
}

for (const botao of document.querySelectorAll("[data-onde]")) {
  botao.addEventListener("click", () => {
    const acender = botao.getAttribute("aria-pressed") !== "true";
    document.querySelectorAll("[data-onde]").forEach((outro) => outro.setAttribute("aria-pressed", outro === botao && acender));
    document.querySelectorAll(".areas > *").forEach((area) => area.classList.toggle("acesa", acender && area.dataset.de === botao.dataset.onde));
    const folha = document.querySelector(".folha");
    if (acender && folha.getBoundingClientRect().bottom < 120) folha.scrollIntoView({ block: "start" });
  });
}

const abrir = () => {
  const alvo = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (alvo?.tagName === "DETAILS") alvo.open = true;
};
addEventListener("hashchange", abrir);
document.addEventListener("click", (clique) => {
  // Tocar de novo na mesma ficha não muda o endereço, mas tem de abrir.
  if (clique.target.closest('a[href*="#"]')) setTimeout(abrir);
});
abrir();

// Os filtros das listas: cada seletor olha o data- do mesmo nome, que pode ter vários valores.
for (const filtro of document.querySelectorAll(".filtro")) {
  const area = filtro.parentElement;
  const linhas = [...area.querySelectorAll("[data-nivel]")];
  const seletores = [...filtro.querySelectorAll("select")];
  const conta = filtro.querySelector("output");
  const filtrar = () => {
    let vistos = 0;
    for (const linha of linhas) {
      linha.hidden = seletores.some(({ dataset, value }) => value && !(linha.dataset[dataset.campo] ?? "").split(" ").includes(value));
      vistos += !linha.hidden;
    }
    for (const grupo of area.querySelectorAll(".grupo-de-lista")) grupo.hidden = !grupo.querySelector("[data-nivel]:not([hidden])");
    conta.textContent = seletores.some((seletor) => seletor.value) ? (vistos ? `${vistos} de ${linhas.length}` : "Nada assim. Tire um dos filtros.") : "";
  };
  filtro.hidden = false;
  filtro.addEventListener("change", filtrar);
  filtro.addEventListener("submit", (envio) => envio.preventDefault());
  filtrar();
}

// Onde caço no meu nível?
const pergunta = document.querySelector("form.nivel");
const lugares = document.getElementById("lugares");
if (pergunta && !lugares) {
  pergunta.addEventListener("submit", (envio) => {
    envio.preventDefault();
    location.href = `${raiz}cacar/index.html#nivel=${pergunta.nivel.value}`;
  });
}
if (pergunta && lugares) {
  const resposta = document.getElementById("resposta");
  const cartoes = [...lugares.children];
  const penalidade = Number(lugares.dataset.penalidade);
  const nomes = (presas) => [...new Set(presas.map((presa) => presa.querySelector("a, span").textContent))].join(", ");
  const mostrar = () => {
    const nivel = Number(pergunta.nivel.value);
    const valido = Number.isInteger(nivel) && nivel >= 1 && nivel <= Number(pergunta.nivel.max);
    const contas = cartoes.map((cartao) => {
      const presas = [...cartao.querySelectorAll(".presas li")];
      const tipos = { boa: [], puxada: [], perigo: [] };
      let [rende, quantos] = [0, 0];
      for (const presa of presas) {
        const acima = Number(presa.dataset.nivel) - nivel;
        const tipo = !valido ? "" : acima > 8 ? ("bravo" in presa.dataset ? "perigo" : "forte") : acima > 3 ? "puxada" : acima > -penalidade ? "boa" : "fraca";
        presa.className = tipo;
        tipos[tipo]?.push(presa);
        if (tipo === "boa") {
          const contra = Number(presa.dataset.contra.split(" ")[pergunta.elemento.value]) / 100;
          rende += Number(presa.dataset.rende) * contra * Number(presa.dataset.quantos);
          quantos += Number(presa.dataset.quantos);
        }
      }
      const recado = cartao.querySelector(".recado");
      recado.hidden = !tipos.perigo.length;
      recado.textContent = tipos.perigo.length ? `Cuidado: ${nomes(tipos.perigo)} ${tipos.perigo.length > 1 ? "atacam" : "ataca"} quem chega perto.` : "";
      return { cartao, serve: tipos.boa.length > 0, perigo: tipos.perigo.length > 0, rende: quantos ? rende / quantos : 0 };
    });
    const servem = contas.filter((conta) => conta.serve);
    lugares.classList.toggle("escolhidos", valido && servem.length > 0);
    if (!valido || !servem.length) {
      for (const { cartao } of contas) cartao.hidden = false;
      lugares.append(...cartoes);
      resposta.textContent = !valido ? "Escreva o seu nível para ver só os lugares que servem." : "Ainda não há monstro para o seu nível no guia. Aqui estão todos os lugares; os mais fortes são os últimos.";
      return;
    }
    for (const conta of contas) conta.cartao.hidden = !conta.serve;
    lugares.append(...contas.sort((a, b) => b.serve - a.serve || a.perigo - b.perigo || b.rende - a.rende).map((conta) => conta.cartao));
    resposta.textContent = servem.length === 1 ? "Um lugar serve para o nível " + nivel + "." : `${servem.length} lugares servem para o nível ${nivel}. Os primeiros rendem mais.`;
  };
  const doEndereco = () => {
    const nivel = location.hash.match(/nivel=(\d+)/) ?? location.search.match(/nivel=(\d+)/);
    if (nivel) pergunta.nivel.value = nivel[1];
    mostrar();
  };
  pergunta.addEventListener("input", () => {
    mostrar();
    history.replaceState(null, "", pergunta.nivel.value ? `#nivel=${pergunta.nivel.value}` : "#");
  });
  pergunta.addEventListener("submit", (envio) => envio.preventDefault());
  addEventListener("hashchange", doEndereco);
  doEndereco();
}
