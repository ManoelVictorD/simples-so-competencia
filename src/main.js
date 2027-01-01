import {
  ANEXOS,
  CENARIOS,
  FONTE,
  FORMAS_VENDA,
  FRENTES_SEMENTE,
  RECEBIVEIS_EXEMPLO,
  alertas,
  alertasTransicao,
  derivarObrigacoes,
  exportarCsv,
  exportarRecebiveisCsv,
  fluxoMensal2027,
  formatarData,
  formatarReais,
  mapaTransicao,
  parseCsvRecebiveis,
  prontidao,
  registrarEvento,
  resumirTransicao,
  validarRecebivel,
  validarTarefa,
} from "./lib/competencia.js";

const $ = (id) => document.getElementById(id);
const hoje = new Date().toISOString().slice(0, 10);
let cenarioAtual = CENARIOS[0].id;
let mapa = null;
let obrigacoes = [];
let tarefas = [];
let trilha = [];
let recebiveis = RECEBIVEIS_EXEMPLO.map((r) => ({ ...r }));
let aliquota = null;

const CLASSE_ROTULO = {
  "entra-dezembro": ["Entra em dezembro", "classe classe-entra"],
  "ja-recebido-2026": ["Já recebido em 2026", "classe classe-recebido"],
  "competencia-2027": ["Competência de 2027", "classe classe-2027"],
  fora: ["Fora da apuração", "classe classe-fora"],
};

function el(tag, texto, classe) {
  const node = document.createElement(tag);
  if (texto !== undefined) node.textContent = texto;
  if (classe) node.className = classe;
  return node;
}

function registrar(acao, detalhe) {
  trilha = registrarEvento(trilha, {
    em: new Date().toISOString(), ator: "demonstração", acao, detalhe,
  });
  renderTrilha();
}

function perfilAtual() {
  return {
    setor: $("setor").value,
    uso: $("uso").value,
    cenario: cenarioAtual,
    dadosSensiveis: $("dadosSensiveis").checked,
    decideSobrePessoas: $("decideSobrePessoas").checked,
    atendePublico: $("atendePublico").checked,
    fornecedorExterno: $("fornecedorExterno").checked,
  };
}

function renderCenarios() {
  const caixa = $("cenarios");
  caixa.replaceChildren();
  for (const c of CENARIOS) {
    const rotulo = el("label", undefined, "cenario");
    const radio = el("input");
    radio.type = "radio";
    radio.name = "cenario";
    radio.value = c.id;
    radio.checked = c.id === cenarioAtual;
    radio.addEventListener("change", () => {
      cenarioAtual = c.id;
      desenhar("cenário trocado");
    });
    const texto = el("span");
    texto.append(el("strong", c.rotulo), el("small", c.descricao));
    rotulo.append(radio, texto);
    caixa.append(rotulo);
  }
  $("fonte-texto").textContent =
    `${FONTE.projeto}. Regime de caixa acaba em ${formatarData(FONTE.fimRegimeCaixa)}; ` +
    `DAS de dezembro vence em ${formatarData(FONTE.dasVencimento)}. Fontes: ${FONTE.fontes}. ` +
    `Recorte registrado em ${formatarData(FONTE.registradoEm)}, válido para revisão até ` +
    `${formatarData(FONTE.validadeAte)}. ${FONTE.aviso}`;
  const caixaAlertas = $("alertas-transicao");
  caixaAlertas.replaceChildren();
  const lista = alertasTransicao(hoje);
  if (!lista.length) {
    caixaAlertas.append(el("p", "Sem alerta da virada hoje. O DAS de dezembro vence em 20/01/2027.", "sem-alerta"));
  }
  for (const a of lista) caixaAlertas.append(el("p", a.texto, "alerta"));
}

function cartao(titulo, valor, nota) {
  const artigo = el("article", undefined, "cartao");
  artigo.append(el("h3", titulo), el("p", valor, "cartao-valor"));
  if (nota) artigo.append(el("p", nota, "cartao-nota"));
  return artigo;
}

function renderMapa() {
  $("carregando-obrigacoes").hidden = true;
  const caixa = $("cartoes");
  caixa.replaceChildren();
  if (!mapa) return;
  caixa.append(
    cartao("Regra do anexo", mapa.regraDoAnexo,
      "LC 214/2025, art. 517, e Resolução CGSN 196/2026, conferidos em 31/12/2026."),
    cartao("A virada", `${mapa.virada}. ${mapa.das}.`,
      "Valor a receber de operação de 2026 não espera o dinheiro para apurar."),
    cartao("Aperto de caixa", `Risco estimado do perfil: ${mapa.riscoCaixa === "media" ? "média" : mapa.riscoCaixa}.`,
      "Estimativa de conferência a partir de prazo, inadimplência e carteira. Não é cálculo oficial do DAS."),
  );
  $("o-que-muda").textContent = `Próximo passo: ${mapa.oQueMuda}`;
}

function renderLivro() {
  const resumo = resumirTransicao(recebiveis, aliquota);
  $("faixa-entra").textContent = formatarReais(resumo.entraDezembroCentavos);
  const caixa = $("resumo-livro");
  caixa.replaceChildren();
  const blocos = [
    ["Entra em dezembro de 2026", formatarReais(resumo.entraDezembroCentavos)],
    ["Já recebido em 2026", formatarReais(resumo.jaRecebido2026Centavos)],
    ["Competência de 2027", formatarReais(resumo.competencia2027Centavos)],
    ["DAS projetado de dezembro",
      resumo.dasProjetadoCentavos === null
        ? "não publicado sem alíquota"
        : `${formatarReais(resumo.dasProjetadoCentavos)} até 20/01/2027`],
  ];
  for (const [rotulo, numero] of blocos) {
    const div = el("div");
    div.append(el("span", rotulo, "rotulo"), el("span", numero, "numero"));
    caixa.append(div);
  }
  const corpo = $("corpo-recebiveis");
  corpo.replaceChildren();
  $("vazio-recebiveis").hidden = recebiveis.length > 0;
  resumo.classificados.forEach((r, indice) => {
    const tr = el("tr");
    const titulo = el("td");
    titulo.append(el("strong", r.empresa), el("br"), el("span", r.descricao));
    const classeCelula = el("td");
    const [rotuloClasse, classeCss] = CLASSE_ROTULO[r.classe];
    classeCelula.append(el("span", rotuloClasse, classeCss), el("br"), el("small", r.motivo));
    const acaoCelula = el("td");
    const botao = el("button", "Remover", "botao botao-pequeno");
    botao.type = "button";
    botao.setAttribute("aria-label", `Remover título ${r.descricao} de ${r.empresa}`);
    botao.addEventListener("click", () => {
      recebiveis.splice(indice, 1);
      registrar("recebivel.removido", `${r.empresa}: ${r.descricao}`);
      renderLivro();
    });
    acaoCelula.append(botao);
    tr.append(titulo, el("td", formatarReais(r.valorCentavos)),
      el("td", formatarData(r.emissao)), el("td", formatarData(r.recebimentoPrevisto)),
      classeCelula, acaoCelula);
    corpo.append(tr);
  });
  const fluxo = fluxoMensal2027(recebiveis);
  const corpoFluxo = $("corpo-fluxo");
  corpoFluxo.replaceChildren();
  const nomesMes = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  for (const m of fluxo) {
    const tr = el("tr");
    tr.append(el("td", `${nomesMes[Number(m.mes.slice(5, 7)) - 1]}/2027`),
      el("td", formatarReais(m.competenciaCentavos)),
      el("td", formatarReais(m.recebimentoCentavos)),
      el("td", formatarReais(m.apertoCentavos)));
    corpoFluxo.append(tr);
  }
  return resumo;
}

function renderObrigacoes() {
  const corpo = $("corpo-obrigacoes");
  corpo.replaceChildren();
  $("vazio-obrigacoes").hidden = obrigacoes.length > 0;
  for (const o of obrigacoes) {
    const tr = el("tr");
    const frente = el("td");
    frente.append(el("strong", o.titulo));
    const relevanciaCelula = el("td");
    relevanciaCelula.append(el("span", o.relevancia === "media" ? "média" : o.relevancia, `relevancia relevancia-${o.relevancia}`));
    const quando = o.diasRestantes < 0 ? `há ${-o.diasRestantes} ${-o.diasRestantes === 1 ? "dia" : "dias"}` : `em ${o.diasRestantes} ${o.diasRestantes === 1 ? "dia" : "dias"}`;
    const prazo = el("td", `${formatarData(o.prazo)} (${quando})`);
    if (!o.prazoConfirmado) prazo.append(el("span", " revisão programada", "selo"));
    const acaoCelula = el("td");
    const botao = el("button", "Criar tarefa", "botao botao-pequeno");
    botao.type = "button";
    botao.addEventListener("click", () => criarTarefaDeObrigacao(o));
    acaoCelula.append(botao);
    tr.append(frente, relevanciaCelula, prazo, el("td", o.responsavelSugerido),
      el("td", o.acao), acaoCelula);
    corpo.append(tr);
  }
  const p = prontidao(tarefas, obrigacoes);
  $("resumo").replaceChildren(el("p",
    `${obrigacoes.length} conferências da virada, ${p.altas} de relevância alta, ` +
    `${p.altasCobertas} já com tarefa. Prontidão das tarefas: ${p.concluidas} ` +
    `de ${p.total} concluídas (${p.percentual}%).`));
}

function renderTarefas() {
  const lista = $("lista-tarefas");
  lista.replaceChildren();
  $("vazio-tarefas").hidden = tarefas.length > 0;
  for (const t of tarefas) {
    const li = el("li", undefined, `tarefa tarefa-${t.status}`);
    const texto = el("span",
      `${t.titulo} · prazo ${formatarData(t.prazo)} · ${t.responsavel ?? "sem responsável"} · ${t.status}`);
    const botao = el("button", t.status === "concluida" ? "Reabrir" : "Concluir", "botao botao-pequeno");
    botao.type = "button";
    botao.addEventListener("click", () => {
      t.status = t.status === "concluida" ? "aberta" : "concluida";
      registrar("tarefa.status", `${t.titulo} -> ${t.status}`);
      renderTarefas();
      renderObrigacoes();
    });
    li.append(texto, botao);
    lista.append(li);
  }
  const caixa = $("alertas");
  caixa.replaceChildren();
  for (const a of alertas(tarefas, hoje)) {
    const tarefa = tarefas.find((t) => t.id === a.tarefaId);
    caixa.append(el("p", `Alerta: ${tarefa?.titulo ?? a.tarefaId} (${a.tipo}, ${a.dias} dias).`, "alerta"));
  }
}

function renderTrilha() {
  const lista = $("lista-trilha");
  lista.replaceChildren();
  $("vazio-trilha").hidden = trilha.length > 0;
  for (const r of trilha) {
    lista.append(el("li", `#${r.seq} ${r.acao}: ${r.detalhe} [hash ${r.hash.slice(0, 12)}]`));
  }
}

function criarTarefaDeObrigacao(o) {
  const titulo = `Conferir: ${o.titulo}`.slice(0, 180);
  if (tarefas.some((t) => t.itemId === o.itemId && t.status !== "concluida")) {
    $("estado-tarefa").textContent = "Já existe tarefa aberta para esta conferência.";
    return;
  }
  tarefas.push({
    id: `demo-${tarefas.length + 1}-${o.itemId}`, titulo, prazo: o.prazo,
    responsavel: o.responsavelSugerido, itemId: o.itemId,
    relevancia: o.relevancia, status: "aberta",
  });
  registrar("tarefa.criada", titulo);
  renderTarefas();
  renderObrigacoes();
}

function baixar(nome, conteúdo, tipo) {
  const url = URL.createObjectURL(new Blob([conteúdo], { type: tipo }));
  const a = el("a");
  a.href = url;
  a.download = nome;
  a.click();
  URL.revokeObjectURL(url);
}

function desenhar(motivo) {
  try {
    const perfil = perfilAtual();
    mapa = mapaTransicao(perfil);
    obrigacoes = derivarObrigacoes(perfil, FRENTES_SEMENTE, hoje);
    renderMapa();
    renderObrigacoes();
    $("estado-perfil").textContent =
      `Virada conferida para ${mapa.setor} no cenário "${mapa.cenario}".`;
    registrar("virada.conferida", `${motivo}: ${perfil.setor}/${perfil.uso}/${perfil.cenario}`);
  } catch {
    $("estado-perfil").textContent = "Perfil inválido. Confira anexo, forma de venda e cenário.";
  }
}

function iniciar() {
  $("setor").replaceChildren();
  $("uso").replaceChildren();
  for (const s of ANEXOS) {
    const opcao = el("option", s.rotulo);
    opcao.value = s.id;
    $("setor").append(opcao);
  }
  for (const u of FORMAS_VENDA) {
    const opcao = el("option", u.rotulo);
    opcao.value = u.id;
    $("uso").append(opcao);
  }
  renderCenarios();
  $("carregando-obrigacoes").hidden = false;
  desenhar("abertura");
  renderLivro();
  renderTarefas();
  renderTrilha();
  $("form-perfil").addEventListener("submit", (ev) => {
    ev.preventDefault();
    desenhar("formulário");
  });
  $("form-aliquota").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const bruto = $("aliquota").value.trim().replace(",", ".");
    const valor = Number(bruto);
    if (!bruto || !Number.isFinite(valor) || valor <= 0 || valor > 100) {
      aliquota = null;
      $("aliquota").setAttribute("aria-invalid", "true");
      $("estado-aliquota").textContent =
        "Alíquota inválida: informe a alíquota efetiva real em %, por exemplo 8,5. Sem ela, o DAS fica não publicado.";
      renderLivro();
      return;
    }
    aliquota = valor;
    $("aliquota").setAttribute("aria-invalid", "false");
    const resumo = renderLivro();
    $("estado-aliquota").textContent =
      `DAS projetado de dezembro: ${formatarReais(resumo.dasProjetadoCentavos)} com alíquota de ${valor}% sobre o valor que entra em dezembro, vencimento em 20/01/2027.`;
    registrar("das.projetado", `alíquota ${valor}%`);
  });
  $("form-recebivel").addEventListener("submit", (ev) => {
    ev.preventDefault();
    try {
      const titulo = validarRecebivel({
        empresa: $("rec-empresa").value,
        descricao: $("rec-descricao").value,
        valorCentavos: Math.round(Number($("rec-valor").value) * 100),
        emissao: $("rec-emissao").value,
        recebimentoPrevisto: $("rec-recebimento").value,
        situacao: $("rec-situacao").value,
      });
      recebiveis.push(titulo);
      $("estado-recebivel").textContent = "Título adicionado ao livro e classificado na virada.";
      registrar("recebivel.adicionado", `${titulo.empresa}: ${titulo.descricao}`);
      renderLivro();
    } catch {
      $("estado-recebivel").textContent =
        "Título inválido: confira empresa, descrição, valor maior que zero e as duas datas, por exemplo emissão 10/12/2026 e recebimento 10/02/2027.";
    }
  });
  $("form-importar").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const { recebiveis: novos, erros } = parseCsvRecebiveis($("csv-texto").value);
    recebiveis.push(...novos);
    $("estado-importar").textContent = erros.length
      ? `Importados ${novos.length} títulos. Linhas recusadas: ${erros.map((e) => `${e.linha} (${e.motivo})`).join(", ")}.`
      : `Importados ${novos.length} títulos, sem linha recusada.`;
    registrar("recebiveis.importados", `${novos.length} títulos, ${erros.length} erros`);
    renderLivro();
  });
  $("restaurar-exemplo").addEventListener("click", () => {
    recebiveis = RECEBIVEIS_EXEMPLO.map((r) => ({ ...r }));
    registrar("livro.restaurado", "exemplo fictício restaurado");
    renderLivro();
  });
  $("form-tarefa").addEventListener("submit", (ev) => {
    ev.preventDefault();
    try {
      const dados = validarTarefa({
        titulo: $("tarefa-título").value,
        prazo: $("tarefa-prazo").value,
        responsavel: $("tarefa-responsável").value,
      });
      tarefas.push({ id: `demo-manual-${tarefas.length + 1}`, ...dados, status: "aberta" });
      $("tarefa-título").setAttribute("aria-invalid", "false");
      $("tarefa-prazo").setAttribute("aria-invalid", "false");
      $("estado-tarefa").textContent = "Tarefa adicionada.";
      registrar("tarefa.criada", dados.titulo);
      renderTarefas();
      renderObrigacoes();
      ev.target.reset();
      $("tarefa-prazo").value = "2027-01-20";
    } catch {
      const titulo = $("tarefa-título");
      const prazo = $("tarefa-prazo");
      const tituloOk = titulo.value.trim().length >= 4;
      titulo.setAttribute("aria-invalid", tituloOk ? "false" : "true");
      prazo.setAttribute("aria-invalid", tituloOk ? "true" : "false");
      $("estado-tarefa").textContent = tituloOk
        ? "Tarefa inválida: informe um prazo válido, por exemplo 20/01/2027."
        : "Tarefa inválida: escreva um título com pelo menos 4 letras, por exemplo levantar recebíveis.";
      (tituloOk ? prazo : titulo).focus();
    }
  });
  $("exportar-csv").addEventListener("click", () => {
    baixar("simples-so-competencia-conferencias.csv", exportarCsv(obrigacoes), "text/csv");
    registrar("exportação.csv", `${obrigacoes.length} conferências`);
  });
  $("exportar-recebiveis").addEventListener("click", () => {
    baixar("simples-so-competencia-livro.csv", exportarRecebiveisCsv(recebiveis), "text/csv");
    registrar("exportação.livro", `${recebiveis.length} títulos`);
  });
  $("exportar-json").addEventListener("click", () => {
    baixar("simples-so-competencia-prova.json",
      JSON.stringify({ fonte: FONTE, mapa, obrigacoes, recebiveis,
        resumo: resumirTransicao(recebiveis, aliquota), fluxo2027: fluxoMensal2027(recebiveis),
        tarefas, trilha }, null, 2),
      "application/json");
    registrar("exportação.json", "prova exportada");
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("public/sw.js").catch(() => {});
  }
}

iniciar();
