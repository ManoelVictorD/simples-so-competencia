import test from "node:test";
import assert from "node:assert/strict";
import {
  ANEXOS, CENARIOS, FONTE, FORMAS_VENDA, FRENTES_SEMENTE, RECEBIVEIS_EXEMPLO,
  alertas, alertasTransicao, classificarRecebivel, deduplicarTarefas,
  derivarObrigacoes, diasEntre, exportarCsv, exportarRecebiveisCsv,
  fluxoMensal2027, formatarData, formatarReais, hashTexto, mapaTransicao,
  parseCsvRecebiveis, prontidao, registrarEvento, resumirTransicao, urgencia,
  validarItem, validarPerfil, validarRecebivel, validarTarefa, verificarTrilha,
} from "../src/lib/competencia.js";

const perfil = { setor: "anexo-i", uso: "parcelado", cenario: "era-caixa",
  dadosSensiveis: true, decideSobrePessoas: false, atendePublico: true, fornecedorExterno: false };

test("fonte registrada com norma, data e validade", () => {
  assert.match(FONTE.projeto, /LC 214\/2025, art\. 517/);
  assert.match(FONTE.projeto, /Resolução CGSN 196\/2026/);
  assert.equal(FONTE.fimRegimeCaixa, "2027-01-01");
  assert.equal(FONTE.dasVencimento, "2027-01-20");
  assert.equal(FONTE.aindaNaoEhLei, false);
  assert.ok(FONTE.validadeAte > FONTE.registradoEm);
});

test("mapa da virada por anexo, forma de venda e cenário", () => {
  const mapa = mapaTransicao(perfil);
  assert.match(mapa.regraDoAnexo, /dezembro de 2026/);
  assert.match(mapa.virada, /01\/01\/2027/);
  assert.match(mapa.das, /20\/01\/2027/);
  assert.equal(mapa.riscoCaixa, "alta");
  const calmo = mapaTransicao({ setor: "geral", uso: "a-vista", cenario: "ja-competencia",
    dadosSensiveis: false, decideSobrePessoas: false, atendePublico: false, fornecedorExterno: false });
  assert.equal(calmo.riscoCaixa, "baixa");
  for (const anexo of ANEXOS) {
    assert.ok(mapaTransicao({ ...perfil, setor: anexo.id }).regraDoAnexo.length > 20);
  }
  for (const uso of FORMAS_VENDA) assert.ok(mapaTransicao({ ...perfil, uso: uso.id }));
  for (const cenario of CENARIOS) assert.ok(mapaTransicao({ ...perfil, cenario: cenario.id }).oQueMuda);
});

test("perfil inválido é recusado por campo", () => {
  assert.throws(() => validarPerfil(null), /perfil_invalido/);
  assert.throws(() => validarPerfil({ ...perfil, setor: "x" }), /anexo_invalido/);
  assert.throws(() => validarPerfil({ ...perfil, uso: "x" }), /forma_venda_invalida/);
  assert.throws(() => validarPerfil({ ...perfil, cenario: "x" }), /cenario_invalido/);
  assert.throws(() => validarPerfil({ ...perfil, dadosSensiveis: "sim" }), /perfil_dadosSensiveis/);
});

test("classificação título a título da virada", () => {
  const base = { empresa: "Loja ME", descricao: "Venda parcelada", valorCentavos: 100000,
    emissao: "2026-12-10", recebimentoPrevisto: "2027-02-10", situacao: "a-receber" };
  assert.equal(classificarRecebivel(base).classe, "entra-dezembro");
  assert.equal(classificarRecebivel({ ...base, situacao: "inadimplente" }).classe, "entra-dezembro");
  assert.match(classificarRecebivel({ ...base, situacao: "inadimplente" }).motivo, /contador/);
  assert.equal(classificarRecebivel({ ...base, situacao: "recebido", recebimentoPrevisto: "2026-12-10" }).classe, "ja-recebido-2026");
  assert.equal(classificarRecebivel({ ...base, recebimentoPrevisto: "2026-12-28" }).classe, "ja-recebido-2026");
  assert.equal(classificarRecebivel({ ...base, emissao: "2027-01-05" }).classe, "competencia-2027");
  assert.equal(classificarRecebivel({ ...base, situacao: "cancelado" }).classe, "fora");
});

test("resumo do exemplo e DAS só com alíquota informada", () => {
  const sem = resumirTransicao(RECEBIVEIS_EXEMPLO);
  assert.equal(sem.entraDezembroCentavos, 5748040);
  assert.equal(sem.jaRecebido2026Centavos, 412000);
  assert.equal(sem.competencia2027Centavos, 1500000);
  assert.equal(sem.dasProjetadoCentavos, null);
  assert.match(sem.aviso, /não publicado/);
  const com = resumirTransicao(RECEBIVEIS_EXEMPLO, 10);
  assert.equal(com.dasProjetadoCentavos, 574804);
  assert.equal(com.dasVencimento, "2027-01-20");
  assert.equal(resumirTransicao(RECEBIVEIS_EXEMPLO, 0).dasProjetadoCentavos, null);
  assert.equal(resumirTransicao(RECEBIVEIS_EXEMPLO, 101).dasProjetadoCentavos, null);
  assert.equal(resumirTransicao([], 10).entraDezembroCentavos, 0);
  assert.ok(com.porEmpresa[0].entraDezembroCentavos >= com.porEmpresa[1].entraDezembroCentavos);
  assert.throws(() => resumirTransicao("x"), /recebiveis_invalidos/);
});

test("fluxo de 2027 competência contra recebimento", () => {
  const fluxo = fluxoMensal2027(RECEBIVEIS_EXEMPLO);
  assert.equal(fluxo.length, 12);
  assert.equal(fluxo[0].mes, "2027-01");
  assert.equal(fluxo[0].competenciaCentavos, 1500000);
  assert.equal(fluxo[0].recebimentoCentavos, 923040);
  assert.equal(fluxo[0].apertoCentavos, 1500000 - 923040);
  assert.equal(fluxo[2].recebimentoCentavos, 1845000 + 1500000);
  assert.throws(() => fluxoMensal2027(null), /recebiveis_invalidos/);
});

test("recebível inválido e valor extremo recusados", () => {
  const base = { empresa: "Loja ME", descricao: "Venda", valorCentavos: 1000,
    emissao: "2026-12-10", recebimentoPrevisto: "2027-02-10" };
  assert.throws(() => validarRecebivel(null), /recebivel_invalido/);
  assert.throws(() => validarRecebivel({ ...base, empresa: "L" }), /empresa_invalida/);
  assert.throws(() => validarRecebivel({ ...base, descricao: "ab" }), /descricao_invalida/);
  assert.throws(() => validarRecebivel({ ...base, valorCentavos: 0 }), /valor_invalido/);
  assert.throws(() => validarRecebivel({ ...base, valorCentavos: 10.5 }), /valor_invalido/);
  assert.throws(() => validarRecebivel({ ...base, valorCentavos: 999999999999 }), /valor_invalido/);
  assert.throws(() => validarRecebivel({ ...base, emissao: "10/12/2026" }), /emissao_invalida/);
  assert.throws(() => validarRecebivel({ ...base, recebimentoPrevisto: "" }), /recebimento_invalido/);
  assert.equal(validarRecebivel({ ...base, situacao: "outra" }).situacao, "a-receber");
});

test("importação CSV com erro relatado por linha", () => {
  const csv = "empresa;descricao;valor;emissao;recebimento;situacao\n"
    + "Loja ME;Venda parcelada;12.500,00;2026-12-10;2027-02-10;a-receber\n"
    + "linha;curta\n"
    + "Loja ME;Valor ruim;abc;2026-12-10;2027-02-10;a-receber";
  const { recebiveis, erros } = parseCsvRecebiveis(csv);
  assert.equal(recebiveis.length, 1);
  assert.equal(recebiveis[0].valorCentavos, 1250000);
  assert.equal(erros.length, 2);
  assert.equal(erros[0].linha, 3);
  assert.deepEqual(parseCsvRecebiveis(""), { recebiveis: [], erros: [] });
});

test("formatação de reais e data", () => {
  assert.equal(formatarReais(5748040), "R$ 57.480,40");
  assert.equal(formatarReais(0), "R$ 0,00");
  assert.equal(formatarReais(-150), "-R$ 1,50");
  assert.equal(formatarReais(10.5), "valor a confirmar");
  assert.equal(formatarData("2027-01-20"), "20/01/2027");
  assert.equal(formatarData("x"), "data a confirmar");
});

test("obrigações derivadas, urgência e alertas da virada", () => {
  const obs = derivarObrigacoes(perfil, FRENTES_SEMENTE, "2027-01-02");
  assert.equal(obs.length, 6);
  assert.ok(obs.some((o) => o.itemId === "das-20-janeiro" && o.prazoConfirmado));
  assert.equal(urgencia("2027-01-20", "2027-01-18").nivel, "critica");
  assert.equal(urgencia("2027-01-20", "2026-12-20").nivel, "normal");
  assert.equal(urgencia("2027-01-20", "2027-01-21").nivel, "encerrado");
  assert.equal(diasEntre("2026-12-31", "2027-01-20"), 20);
  assert.throws(() => diasEntre("x", "2027-01-20"), /data_invalida/);
  assert.throws(() => derivarObrigacoes(perfil, "x", "2027-01-02"), /itens_invalidos/);
  assert.ok(alertasTransicao("2027-01-10").some((a) => a.tipo === "das-proximo"));
  assert.ok(alertasTransicao("2027-02-01").some((a) => a.tipo === "das-vencido-conferir"));
  assert.ok(alertasTransicao("2027-02-10").some((a) => a.tipo === "fonte-vencendo"));
});

test("item, tarefa, prontidão, dedupe e alertas", () => {
  const item = validarItem({ titulo: "Conferir dezembro", encerraEm: "2027-01-15", tipo: "apuracao" });
  assert.equal(item.tipo, "apuracao");
  assert.equal(validarItem({ titulo: "Conferir dezembro", encerraEm: "2027-01-15", tipo: "x" }).tipo, "outro");
  assert.throws(() => validarItem(null), /item_invalido/);
  assert.throws(() => validarItem({ titulo: "ab", encerraEm: "2027-01-15" }), /titulo_invalido/);
  assert.throws(() => validarItem({ titulo: "Conferir", encerraEm: "15/01/2027" }), /prazo_invalido/);
  const tarefa = validarTarefa({ titulo: "Levantar recebíveis", prazo: "2027-01-08", relevancia: "alta" });
  assert.equal(tarefa.relevancia, "alta");
  assert.throws(() => validarTarefa(null), /tarefa_invalida/);
  const tarefas = [
    { id: "1", titulo: "A", prazo: "2026-12-01", responsavel: null, status: "aberta", itemId: "das-20-janeiro" },
    { id: "2", titulo: "B", prazo: "2027-01-05", responsavel: "Ana", status: "aberta" },
    { id: "3", titulo: "C", prazo: "2027-01-05", responsavel: "Ana", status: "concluida" },
  ];
  const lista = alertas(tarefas, "2027-01-02");
  assert.ok(lista.some((a) => a.tipo === "vencida"));
  assert.ok(lista.some((a) => a.tipo === "sem-responsavel"));
  assert.ok(lista.some((a) => a.tipo === "vence-em-7-dias"));
  const obs = derivarObrigacoes(perfil, FRENTES_SEMENTE, "2027-01-02");
  const p = prontidao(tarefas, obs);
  assert.equal(p.total, 3);
  assert.equal(p.concluidas, 1);
  assert.equal(deduplicarTarefas([...tarefas, { ...tarefas[0], id: "9" }]).length, 3);
});

test("trilha encadeada, hash e exportações seguras", () => {
  let trilha = registrarEvento([], { em: "2027-01-02T00:00:00Z", ator: "teste", acao: "virada.conferida", detalhe: "abertura" });
  trilha = registrarEvento(trilha, { em: "2027-01-02T01:00:00Z", ator: "teste", acao: "das.projetado", detalhe: "alíquota 10%" });
  assert.equal(verificarTrilha(trilha), true);
  assert.equal(verificarTrilha([{ ...trilha[0], detalhe: "adulterado" }, trilha[1]]), false);
  assert.match(hashTexto("simples"), /^[0-9a-f]{16}$/);
  const csv = exportarCsv(derivarObrigacoes(perfil, FRENTES_SEMENTE, "2027-01-02"));
  assert.match(csv, /das-20-janeiro/);
  const livro = exportarRecebiveisCsv([{ empresa: "=cmd", descricao: "Venda teste", valorCentavos: 1000,
    emissao: "2026-12-10", recebimentoPrevisto: "2027-02-10", situacao: "a-receber" }]);
  assert.match(livro, /"'=cmd"/);
  assert.match(livro, /entra-dezembro/);
});
