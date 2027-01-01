// Mutacao dirigida: cada invariante abaixo mata um mutante conhecido do dominio.
import { FRENTES_SEMENTE, alertas, alertasTransicao, classificarRecebivel,
  derivarObrigacoes, mapaTransicao, resumirTransicao, urgencia } from "../src/lib/competencia.js";
const base = { setor: "anexo-i", uso: "parcelado", cenario: "era-caixa",
  dadosSensiveis: false, decideSobrePessoas: false, atendePublico: false, fornecedorExterno: false };
const titulo = { empresa: "Loja ME", descricao: "Venda parcelada", valorCentavos: 100000,
  emissao: "2026-12-10", recebimentoPrevisto: "2027-02-10", situacao: "a-receber" };
const casos = [
  ["urgencia critica vira normal", urgencia("2027-01-20", "2027-01-18").nivel === "critica"],
  ["encerrado vira critica", urgencia("2027-01-18", "2027-01-20").nivel === "encerrado"],
  ["recebivel de 2026 nao entra em dezembro", classificarRecebivel(titulo).classe === "entra-dezembro"],
  ["cancelado vira receita", classificarRecebivel({ ...titulo, situacao: "cancelado" }).classe === "fora"],
  ["DAS inventado sem aliquota", resumirTransicao([titulo]).dasProjetadoCentavos === null],
  ["DAS some com aliquota", resumirTransicao([titulo], 10).dasProjetadoCentavos === 10000],
  ["virada some do mapa", mapaTransicao(base).aindaNaoEhLei === false],
  ["alerta do DAS some perto do vencimento",
    alertasTransicao("2027-01-10").some((a) => a.tipo === "das-proximo")],
  ["alerta de vencida some", alertas(
    [{ id: "1", titulo: "A", prazo: "2026-12-01", responsavel: "Contador", status: "aberta" }],
    "2026-12-22").some((a) => a.tipo === "vencida")],
  ["frentes somem da preparacao",
    derivarObrigacoes(base, FRENTES_SEMENTE, "2027-01-02").length === 6],
];
const thresholds = { break: 100 };
let mortos = 0;
for (const [nome, ok] of casos) { console.log(`${ok ? "MORTO" : "VIVO"}: ${nome}`); if (ok) mortos += 1; }
console.log(`mutacao dirigida: ${mortos}/${casos.length} mortos (break 100%)`);
if ((mortos / casos.length) * 100 < thresholds.break) process.exit(1);
