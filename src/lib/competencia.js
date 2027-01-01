// Simples Só Competência: regras puras da virada do regime de caixa
// para o regime de competência no Simples Nacional, sem rede nem DOM.
// Fonte: Lei Complementar 214/2025, art. 517, e Resolução CGSN
// 196/2026, repercutidos de 25 a 29/12/2026 e conferidos em
// 31/12/2026 na análise de mercado do lote. O regime de caixa acaba
// em 01/01/2027: valor a receber de operação de 2026 entra na
// apuração de dezembro de 2026, com DAS vencendo em 20/01/2027.
// A alíquota efetiva nunca é inventada aqui: quem usa informa a sua,
// tirada da apuração real da empresa. Sem alíquota, o DAS projetado
// é null (não publicado), nunca zero disfarçado.

export const FONTE = Object.freeze({
  projeto: "LC 214/2025, art. 517, e Resolução CGSN 196/2026 (fim do regime de caixa no Simples)",
  fimRegimeCaixa: "2027-01-01",
  apuracaoTransicao: "2026-12",
  dasVencimento: "2027-01-20",
  registradoEm: "2026-12-31",
  validadeAte: "2027-02-28",
  fontes: "LC 214/2025, art. 517, e Resolução CGSN 196/2026, repercutidos de 25 a 29/12/2026",
  aindaNaoEhLei: false,
  aviso:
    "Quem apurava pelo regime de caixa inclui na apuração de dezembro de 2026 tudo que vendeu em 2026 e ainda não recebeu. A partir de 01/01/2027 o imposto nasce no faturamento (competência), antes do dinheiro entrar. O DAS da apuração de dezembro vence em 20/01/2027. Confira a norma vigente e a orientação do seu contador antes de fechar: isto não é parecer contábil.",
});

export const ANEXOS = Object.freeze([
  { id: "anexo-i", rotulo: "Anexo I: comércio", regra: "Comércio varejista e atacadista: venda parcelada e cartão a receber entram na apuração de dezembro de 2026." },
  { id: "anexo-ii", rotulo: "Anexo II: indústria", regra: "Indústria: faturamento de dezembro com prazo para o cliente entra na apuração de dezembro de 2026, mesmo sem recebimento." },
  { id: "anexo-iii", rotulo: "Anexo III: serviços", regra: "Serviços do Anexo III: nota emitida em 2026 com recebimento em 2027 entra na apuração de dezembro de 2026." },
  { id: "anexo-iv", rotulo: "Anexo IV: serviços com folha", regra: "Serviços do Anexo IV: competência manda na receita; a folha segue regra própria, confira com o contador." },
  { id: "anexo-v", rotulo: "Anexo V: serviços intelectuais", regra: "Serviços do Anexo V: contrato faturado em 2026 e pago em parcelas de 2027 entra na apuração de dezembro de 2026." },
  { id: "geral", rotulo: "Outro ou ainda não sei", regra: "Sem anexo confirmado, trate todo recebível de operação de 2026 como candidato à apuração de dezembro e confirme com o contador." },
]);

export const FORMAS_VENDA = Object.freeze([
  { id: "parcelado", rotulo: "Venda parcelada no boleto ou carnê" },
  { id: "cartao", rotulo: "Cartão de crédito a receber" },
  { id: "prazo", rotulo: "Faturado com prazo para empresa cliente" },
  { id: "recorrente", rotulo: "Contrato recorrente mensal" },
  { id: "a-vista", rotulo: "Quase tudo à vista" },
]);

export const CENARIOS = Object.freeze([
  { id: "era-caixa", rotulo: "Apurava pelo regime de caixa",
    descricao: "A empresa pagava DAS sobre o que entrava. Na virada, o que vendeu em 2026 e não recebeu entra de uma vez na apuração de dezembro de 2026.",
    oQueMuda: "Levante todos os recebíveis de operação de 2026, some o que entra em dezembro e reserve o DAS de 20/01/2027 antes de gastar o caixa de janeiro." },
  { id: "ja-competencia", rotulo: "Já apurava por competência",
    descricao: "A empresa já pagava DAS sobre o faturamento. A virada muda pouco na apuração, mas o fluxo de 2027 continua pedindo reserva mês a mês.",
    oQueMuda: "Confira se nenhum recebível de 2026 ficou fora da apuração de dezembro por engano e monte a reserva mensal de 2027 por competência." },
  { id: "misto", rotulo: "Misto ou não sei como apurava",
    descricao: "Parte no caixa, parte na competência, ou ninguém sabe dizer. É o caso mais arriscado: o erro aparece como multa ou DAS em dobro.",
    oQueMuda: "Reconcile nota a nota o que já foi apurado em 2026 antes de somar qualquer valor em dezembro; duplicar receita também custa." },
]);

const TODOS_ANEXOS = ANEXOS.map((a) => a.id);

// Frentes de conferência da virada. Prazo é data de revisão declarada,
// salvo o vencimento do DAS, que vem da fonte registrada.
export const FRENTES_SEMENTE = Object.freeze([
  { id: "recebiveis-2026", titulo: "Levantar recebíveis de operação de 2026 ainda não recebidos",
    tipo: "preparacao", encerraEm: "2027-01-08", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_ANEXOS,
    acaoSugerida: "Exportar do sistema todos os títulos de venda de 2026 com recebimento previsto em 2027, por empresa da carteira.",
    responsavelSugerido: "Contador com o financeiro da empresa" },
  { id: "apuracao-dezembro", titulo: "Fechar a apuração de dezembro de 2026 com a competência cheia",
    tipo: "apuracao", encerraEm: "2027-01-15", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_ANEXOS,
    acaoSugerida: "Somar à receita de dezembro o valor a receber de 2026 e conferir contra as notas emitidas, sem duplicar o já apurado.",
    responsavelSugerido: "Contador responsável pela apuração" },
  { id: "das-20-janeiro", titulo: "Reservar o DAS de dezembro com vencimento em 20/01/2027",
    tipo: "pagamento", encerraEm: "2027-01-20", encerramentoConfirmado: true,
    temaConfirmado: true, setores: TODOS_ANEXOS,
    acaoSugerida: "Projetar o DAS com a alíquota efetiva real da empresa e separar o valor antes do vencimento, mesmo sem o recebimento correspondente.",
    responsavelSugerido: "Financeiro da empresa" },
  { id: "fluxo-2027", titulo: "Montar o fluxo de 2027: competência contra recebimento previsto",
    tipo: "preparacao", encerraEm: "2027-01-31", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_ANEXOS,
    acaoSugerida: "Mês a mês, comparar o faturamento que gera DAS com o dinheiro que deve entrar e apontar o mês de aperto de caixa.",
    responsavelSugerido: "Financeiro com o contador" },
  { id: "inadimplencia", titulo: "Separar inadimplente e cancelado do valor a receber",
    tipo: "conferencia", encerraEm: "2027-01-15", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_ANEXOS,
    acaoSugerida: "Marcar título vencido sem pagamento, devolução e cancelamento para não apurar receita que não se sustenta, com registro do motivo.",
    responsavelSugerido: "Contador com o comercial" },
  { id: "carteira", titulo: "Conferir a carteira inteira, empresa por empresa (serve em todo cenário)",
    tipo: "preparacao", encerraEm: "2027-01-31", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_ANEXOS,
    acaoSugerida: "Repetir a conferência para cada ME e EPP da carteira e registrar quem já fechou, quem falta e qual o risco de cada uma.",
    responsavelSugerido: "Escritório contábil" },
]);

const DATA_RE = /^\d{4}-\d{2}-\d{2}$/;

export function diasEntre(deISO, ateISO) {
  if (!DATA_RE.test(deISO) || !DATA_RE.test(ateISO)) throw new TypeError("data_invalida");
  const de = Date.parse(`${deISO}T00:00:00Z`);
  const ate = Date.parse(`${ateISO}T00:00:00Z`);
  if (Number.isNaN(de) || Number.isNaN(ate)) throw new TypeError("data_invalida");
  return Math.round((ate - de) / 86400000);
}

export function urgencia(encerraEm, hojeISO) {
  const dias = diasEntre(hojeISO, encerraEm);
  if (dias < 0) return { nivel: "encerrado", dias };
  if (dias <= 7) return { nivel: "critica", dias };
  if (dias <= 21) return { nivel: "alta", dias };
  return { nivel: "normal", dias };
}

export function validarPerfil(perfil) {
  if (!perfil || typeof perfil !== "object") throw new TypeError("perfil_invalido");
  if (!TODOS_ANEXOS.includes(perfil.setor)) throw new TypeError("anexo_invalido");
  if (!FORMAS_VENDA.some((u) => u.id === perfil.uso)) throw new TypeError("forma_venda_invalida");
  if (!CENARIOS.some((c) => c.id === perfil.cenario)) throw new TypeError("cenario_invalido");
  for (const campo of ["dadosSensiveis", "decideSobrePessoas", "atendePublico", "fornecedorExterno"]) {
    if (typeof perfil[campo] !== "boolean") throw new TypeError(`perfil_${campo}`);
  }
  return perfil;
}

// Os quatro sinais do formulário, com nome de domínio:
// dadosSensiveis = prazo longo para receber; decideSobrePessoas =
// inadimplência relevante; atendePublico = muitas empresas na
// carteira; fornecedorExterno = depende de cartão ou antecipação.
export function mapaTransicao(perfil) {
  validarPerfil(perfil);
  const anexo = ANEXOS.find((a) => a.id === perfil.setor);
  const cenario = CENARIOS.find((c) => c.id === perfil.cenario);
  const impacto = (perfil.decideSobrePessoas ? 2 : 0) + (perfil.dadosSensiveis ? 2 : 0)
    + (perfil.atendePublico ? 1 : 0) + (perfil.fornecedorExterno ? 1 : 0)
    + (["parcelado", "prazo"].includes(perfil.uso) ? 2 : 0)
    + (perfil.cenario === "era-caixa" ? 2 : perfil.cenario === "misto" ? 1 : 0);
  return {
    setor: anexo.rotulo,
    uso: FORMAS_VENDA.find((u) => u.id === perfil.uso).rotulo,
    cenario: cenario.rotulo,
    regraDoAnexo: anexo.regra,
    virada: "Regime de caixa acaba em 01/01/2027; recebível de operação de 2026 entra na apuração de dezembro de 2026",
    das: "DAS da apuração de dezembro de 2026 com vencimento em 20/01/2027, mesmo sem o dinheiro ter entrado",
    riscoCaixa: impacto >= 6 ? "alta" : impacto >= 3 ? "media" : "baixa",
    oQueMuda: cenario.oQueMuda,
    aindaNaoEhLei: false,
    fonte: `${FONTE.fontes}; conferido em 31/12/2026`,
  };
}

function relevancia(item, perfil) {
  let pontos = item.setores.includes(perfil.setor) ? 2 : 0;
  if (item.id === "recebiveis-2026" && ["parcelado", "prazo", "cartao"].includes(perfil.uso)) pontos += 2;
  if (item.id === "das-20-janeiro" && perfil.cenario === "era-caixa") pontos += 2;
  if (item.id === "inadimplencia" && perfil.decideSobrePessoas) pontos += 2;
  if (item.id === "carteira" && perfil.atendePublico) pontos += 2;
  if (item.id === "fluxo-2027" && perfil.dadosSensiveis) pontos += 2;
  if (!item.temaConfirmado) pontos = Math.min(pontos, 2);
  if (pontos >= 4) return "alta";
  if (pontos >= 2) return "media";
  return "baixa";
}

export function derivarObrigacoes(perfil, itens, hojeISO) {
  validarPerfil(perfil);
  if (!Array.isArray(itens)) throw new TypeError("itens_invalidos");
  return itens.map((item) => {
    const u = urgencia(item.encerraEm, hojeISO);
    return {
      itemId: item.id, titulo: item.titulo,
      relevancia: relevancia(item, perfil),
      prazo: item.encerraEm, prazoConfirmado: Boolean(item.encerramentoConfirmado),
      urgencia: u.nivel, diasRestantes: u.dias,
      responsavelSugerido: item.responsavelSugerido, acao: item.acaoSugerida,
      temaConfirmado: Boolean(item.temaConfirmado),
      natureza: "conferência da virada de regime, com fonte e data",
    };
  }).sort((a, b) => a.diasRestantes - b.diasRestantes || a.titulo.localeCompare(b.titulo));
}

export function alertasTransicao(hojeISO) {
  const lista = [];
  const diasDas = diasEntre(hojeISO, FONTE.dasVencimento);
  if (diasDas < 0) lista.push({ tipo: "das-vencido-conferir", dias: diasDas,
    texto: "O DAS de dezembro de 2026 venceu em 20/01/2027: confira se foi pago com a competência cheia ou se cabe retificação." });
  else if (diasDas <= 21) lista.push({ tipo: "das-proximo", dias: diasDas,
    texto: `Faltam ${diasDas} dias para o DAS de 20/01/2027: reserve o valor da apuração de dezembro antes do vencimento.` });
  const validade = diasEntre(hojeISO, FONTE.validadeAte);
  if (validade <= 30 && validade >= 0) lista.push({ tipo: "fonte-vencendo", dias: validade,
    texto: `O recorte da fonte vence em ${validade} dias; revise a norma antes de usar a conferência.` });
  return lista;
}

export function validarItem(item) {
  if (!item || typeof item !== "object") throw new TypeError("item_invalido");
  const titulo = String(item.titulo ?? "").trim();
  if (titulo.length < 4 || titulo.length > 180) throw new TypeError("titulo_invalido");
  if (!DATA_RE.test(item.encerraEm ?? "")) throw new TypeError("prazo_invalido");
  diasEntre("2026-01-01", item.encerraEm);
  const setores = Array.isArray(item.setores)
    ? item.setores.filter((s) => TODOS_ANEXOS.includes(s)) : [];
  return {
    titulo,
    tipo: ["preparacao", "apuracao", "pagamento", "conferencia", "outro"].includes(item.tipo)
      ? item.tipo : "outro",
    encerraEm: item.encerraEm,
    encerramentoConfirmado: Boolean(item.encerramentoConfirmado),
    temaConfirmado: Boolean(item.temaConfirmado),
    setores: setores.length ? setores : TODOS_ANEXOS,
    acaoSugerida: String(item.acaoSugerida ?? "").trim().slice(0, 400)
      || "Avaliar o impacto na apuração da empresa e registrar a decisão.",
    responsavelSugerido: String(item.responsavelSugerido ?? "").trim().slice(0, 80)
      || "Contador responsável",
    fonte: String(item.fonte ?? "").trim().slice(0, 200) || null,
  };
}

// Recebível: empresa, descrição, valor em centavos (inteiro, sem
// flutuante em dinheiro), emissão (competência), recebimento
// previsto e situação. Valor extremo é recusado, nunca truncado.
export const SITUACOES = Object.freeze(["a-receber", "recebido", "inadimplente", "cancelado"]);

export function validarRecebivel(r) {
  if (!r || typeof r !== "object") throw new TypeError("recebivel_invalido");
  const empresa = String(r.empresa ?? "").trim().slice(0, 80);
  if (empresa.length < 2) throw new TypeError("empresa_invalida");
  const descricao = String(r.descricao ?? "").trim().slice(0, 140);
  if (descricao.length < 3) throw new TypeError("descricao_invalida");
  const valorCentavos = Number(r.valorCentavos);
  if (!Number.isInteger(valorCentavos) || valorCentavos <= 0 || valorCentavos > 100000000000) {
    throw new TypeError("valor_invalido");
  }
  if (!DATA_RE.test(r.emissao ?? "")) throw new TypeError("emissao_invalida");
  if (!DATA_RE.test(r.recebimentoPrevisto ?? "")) throw new TypeError("recebimento_invalido");
  diasEntre("2020-01-01", r.emissao);
  diasEntre("2020-01-01", r.recebimentoPrevisto);
  const situacao = SITUACOES.includes(r.situacao) ? r.situacao : "a-receber";
  return { empresa, descricao, valorCentavos, emissao: r.emissao,
    recebimentoPrevisto: r.recebimentoPrevisto, situacao };
}

// Classificação da virada, título a título:
// entra-dezembro: operação de 2026, ainda a receber em 2027.
// ja-recebido-2026: dinheiro entrou em 2026, já estava no caixa.
// competencia-2027: operação de 2027, apura no mês da emissão.
// fora: cancelado, não é receita. Inadimplente de 2026 continua
// candidato a dezembro, marcado para conferência do contador.
export function classificarRecebivel(r) {
  const v = validarRecebivel(r);
  if (v.situacao === "cancelado") return { ...v, classe: "fora", motivo: "Cancelado: não é receita apurável." };
  const anoEmissao = Number(v.emissao.slice(0, 4));
  const anoRecebimento = Number(v.recebimentoPrevisto.slice(0, 4));
  if (anoEmissao >= 2027) {
    return { ...v, classe: "competencia-2027",
      motivo: "Operação de 2027: apura no mês da emissão, pelo regime de competência." };
  }
  if (v.situacao === "recebido" || anoRecebimento <= 2026) {
    return { ...v, classe: "ja-recebido-2026",
      motivo: "Recebido em 2026: já entrou na apuração pelo caixa, não soma de novo." };
  }
  return { ...v, classe: "entra-dezembro",
    motivo: v.situacao === "inadimplente"
      ? "Operação de 2026 inadimplente: candidato à apuração de dezembro, confira o tratamento com o contador."
      : "Operação de 2026 a receber em 2027: entra na apuração de dezembro de 2026." };
}

export function resumirTransicao(recebiveis, aliquotaEfetivaPercentual) {
  if (!Array.isArray(recebiveis)) throw new TypeError("recebiveis_invalidos");
  const classificados = recebiveis.map(classificarRecebivel);
  const soma = (classe) => classificados
    .filter((r) => r.classe === classe)
    .reduce((total, r) => total + r.valorCentavos, 0);
  const entraDezembro = soma("entra-dezembro");
  const jaRecebido = soma("ja-recebido-2026");
  const competencia2027 = soma("competencia-2027");
  const fora = soma("fora");
  const aliquota = Number(aliquotaEfetivaPercentual);
  const aliquotaValida = Number.isFinite(aliquota) && aliquota > 0 && aliquota <= 100;
  const dasProjetadoCentavos = aliquotaValida
    ? Math.round((entraDezembro * aliquota) / 100) : null;
  const porEmpresa = new Map();
  for (const r of classificados) {
    if (!porEmpresa.has(r.empresa)) {
      porEmpresa.set(r.empresa, { empresa: r.empresa, entraDezembroCentavos: 0, titulos: 0 });
    }
    const e = porEmpresa.get(r.empresa);
    e.titulos += 1;
    if (r.classe === "entra-dezembro") e.entraDezembroCentavos += r.valorCentavos;
  }
  return {
    classificados,
    entraDezembroCentavos: entraDezembro,
    jaRecebido2026Centavos: jaRecebido,
    competencia2027Centavos: competencia2027,
    foraCentavos: fora,
    aliquotaEfetivaPercentual: aliquotaValida ? aliquota : null,
    dasProjetadoCentavos,
    dasVencimento: FONTE.dasVencimento,
    porEmpresa: [...porEmpresa.values()]
      .sort((a, b) => b.entraDezembroCentavos - a.entraDezembroCentavos),
    aviso: aliquotaValida
      ? "DAS projetado só sobre o valor que entra em dezembro, com a alíquota efetiva informada. Não substitui a apuração oficial."
      : "Sem alíquota efetiva informada, o DAS projetado fica não publicado (null), nunca zero inventado.",
  };
}

// Fluxo de 2027 mês a mês: competência (emissão) contra recebimento
// previsto, com o aperto de caixa de cada mês em centavos.
export function fluxoMensal2027(recebiveis) {
  if (!Array.isArray(recebiveis)) throw new TypeError("recebiveis_invalidos");
  const meses = Array.from({ length: 12 }, (_, i) => ({
    mes: `2027-${String(i + 1).padStart(2, "0")}`,
    competenciaCentavos: 0, recebimentoCentavos: 0, apertoCentavos: 0,
  }));
  for (const bruto of recebiveis) {
    const r = classificarRecebivel(bruto);
    if (r.classe === "fora") continue;
    if (r.emissao.startsWith("2027-")) {
      meses[Number(r.emissao.slice(5, 7)) - 1].competenciaCentavos += r.valorCentavos;
    }
    if (r.recebimentoPrevisto.startsWith("2027-") && r.situacao !== "inadimplente") {
      meses[Number(r.recebimentoPrevisto.slice(5, 7)) - 1].recebimentoCentavos += r.valorCentavos;
    }
  }
  for (const m of meses) m.apertoCentavos = m.competenciaCentavos - m.recebimentoCentavos;
  return meses;
}

// Importação CSV simples e declarada: empresa;descricao;valor;
// emissao;recebimento;situacao, valor em reais com vírgula ou ponto.
// Linha inválida é relatada com número, nunca descartada em silêncio.
export function parseCsvRecebiveis(texto) {
  const linhas = String(texto ?? "").split(/\r?\n/).filter((l) => l.trim().length);
  const recebiveis = [];
  const erros = [];
  linhas.forEach((linha, indice) => {
    const numero = indice + 1;
    if (/^empresa\s*;/i.test(linha.trim())) return;
    const partes = linha.split(";").map((p) => p.trim());
    if (partes.length < 5) { erros.push({ linha: numero, motivo: "colunas_faltando" }); return; }
    const valor = Number(partes[2].replace(/\./g, "").replace(",", "."));
    try {
      recebiveis.push(validarRecebivel({
        empresa: partes[0], descricao: partes[1],
        valorCentavos: Math.round(valor * 100),
        emissao: partes[3], recebimentoPrevisto: partes[4],
        situacao: partes[5] ?? "a-receber",
      }));
    } catch (e) {
      erros.push({ linha: numero, motivo: e.message });
    }
  });
  return { recebiveis, erros };
}

export function formatarReais(centavos) {
  if (!Number.isInteger(centavos)) return "valor a confirmar";
  const sinal = centavos < 0 ? "-" : "";
  const absoluto = Math.abs(centavos);
  const reais = Math.floor(absoluto / 100);
  const cent = String(absoluto % 100).padStart(2, "0");
  const agrupado = String(reais).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sinal}R$ ${agrupado},${cent}`;
}

export const RECEBIVEIS_EXEMPLO = Object.freeze([
  { empresa: "Loja Exemplo ME", descricao: "Venda parcelada de dezembro, 3 boletos", valorCentavos: 1845000, emissao: "2026-12-10", recebimentoPrevisto: "2027-03-10", situacao: "a-receber" },
  { empresa: "Loja Exemplo ME", descricao: "Cartão de crédito de dezembro a receber", valorCentavos: 923040, emissao: "2026-12-22", recebimentoPrevisto: "2027-01-21", situacao: "a-receber" },
  { empresa: "Loja Exemplo ME", descricao: "Venda à vista de dezembro já recebida", valorCentavos: 412000, emissao: "2026-12-05", recebimentoPrevisto: "2026-12-05", situacao: "recebido" },
  { empresa: "Serviços Exemplo EPP", descricao: "Contrato faturado em novembro, pago em fevereiro", valorCentavos: 2600000, emissao: "2026-11-18", recebimentoPrevisto: "2027-02-18", situacao: "a-receber" },
  { empresa: "Serviços Exemplo EPP", descricao: "Nota de janeiro de 2027, recebimento em março", valorCentavos: 1500000, emissao: "2027-01-12", recebimentoPrevisto: "2027-03-12", situacao: "a-receber" },
  { empresa: "Serviços Exemplo EPP", descricao: "Título vencido sem pagamento desde outubro", valorCentavos: 380000, emissao: "2026-09-30", recebimentoPrevisto: "2027-01-30", situacao: "inadimplente" },
]);

export function validarTarefa(tarefa) {
  if (!tarefa || typeof tarefa !== "object") throw new TypeError("tarefa_invalida");
  const titulo = String(tarefa.titulo ?? "").trim();
  if (titulo.length < 4 || titulo.length > 180) throw new TypeError("titulo_invalido");
  if (!DATA_RE.test(tarefa.prazo ?? "")) throw new TypeError("prazo_invalido");
  diasEntre("2026-01-01", tarefa.prazo);
  return {
    titulo, prazo: tarefa.prazo,
    responsavel: String(tarefa.responsavel ?? "").trim().slice(0, 80) || null,
    itemId: String(tarefa.itemId ?? "").trim().slice(0, 80) || null,
    relevancia: ["alta", "media", "baixa"].includes(tarefa.relevancia)
      ? tarefa.relevancia : "media",
  };
}

export function alertas(tarefas, hojeISO) {
  const lista = [];
  for (const t of tarefas) {
    if (t.status === "concluida") continue;
    const u = urgencia(t.prazo, hojeISO);
    if (u.nivel === "encerrado") lista.push({ tarefaId: t.id, tipo: "vencida", dias: u.dias });
    else if (u.nivel === "critica") lista.push({ tarefaId: t.id, tipo: "vence-em-7-dias", dias: u.dias });
    if (!t.responsavel) lista.push({ tarefaId: t.id, tipo: "sem-responsavel", dias: u.dias });
  }
  return lista.sort((a, b) => a.dias - b.dias);
}

export function prontidao(tarefas, obrigacoes) {
  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.status === "concluida").length;
  const altas = obrigacoes.filter((o) => o.relevancia === "alta").length;
  const cobertas = new Set(tarefas.filter((t) => t.itemId).map((t) => t.itemId));
  const altasCobertas = obrigacoes.filter(
    (o) => o.relevancia === "alta" && cobertas.has(o.itemId)).length;
  const percentual = total === 0 ? 0 : Math.round((concluidas / total) * 100);
  return { total, concluidas, percentual, altas, altasCobertas };
}

export function deduplicarTarefas(tarefas) {
  const vistos = new Set();
  return tarefas.filter((t) => {
    const chave = `${t.itemId ?? ""}|${t.titulo.trim().toLowerCase()}|${t.prazo}`;
    if (vistos.has(chave)) return false;
    vistos.add(chave);
    return true;
  });
}

export function hashTexto(texto) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < texto.length; i += 1) {
    const ch = texto.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}

export function registrarEvento(trilha, evento) {
  const anterior = trilha.length ? trilha[trilha.length - 1].hash : "inicio";
  const registro = {
    seq: trilha.length + 1, em: evento.em,
    ator: String(evento.ator ?? "sistema").slice(0, 80),
    acao: String(evento.acao ?? "").slice(0, 120),
    detalhe: String(evento.detalhe ?? "").slice(0, 300), anterior,
  };
  registro.hash = hashTexto(JSON.stringify(registro));
  return [...trilha, registro];
}

export function verificarTrilha(trilha) {
  let anterior = "inicio";
  for (const registro of trilha) {
    if (registro.anterior !== anterior) return false;
    const { hash, ...resto } = registro;
    if (hashTexto(JSON.stringify(resto)) !== hash) return false;
    anterior = hash;
  }
  return true;
}

function celulaCsv(valor) {
  const texto = String(valor ?? "");
  const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
  return `"${seguro.replaceAll('"', '""')}"`;
}

export function exportarCsv(obrigacoes) {
  const cabecalho = ["item", "titulo", "relevancia", "prazo_revisao", "prazo_confirmado",
    "urgencia", "responsavel_sugerido", "acao", "natureza"];
  const linhas = obrigacoes.map((o) => [o.itemId, o.titulo, o.relevancia, o.prazo,
    o.prazoConfirmado ? "sim" : "não", o.urgencia, o.responsavelSugerido, o.acao, o.natureza]
    .map(celulaCsv).join(";"));
  return [cabecalho.join(";"), ...linhas].join("\n") + "\n";
}

export function exportarRecebiveisCsv(recebiveis) {
  const cabecalho = ["empresa", "descricao", "valor_centavos", "emissao",
    "recebimento_previsto", "situacao", "classe", "motivo"];
  const linhas = recebiveis.map((r) => {
    const c = classificarRecebivel(r);
    return [c.empresa, c.descricao, c.valorCentavos, c.emissao,
      c.recebimentoPrevisto, c.situacao, c.classe, c.motivo].map(celulaCsv).join(";");
  });
  return [cabecalho.join(";"), ...linhas].join("\n") + "\n";
}

export function formatarData(iso) {
  if (!DATA_RE.test(iso ?? "")) return "data a confirmar";
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}
