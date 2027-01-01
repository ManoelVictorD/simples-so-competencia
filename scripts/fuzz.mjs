import { ANEXOS, CENARIOS, FORMAS_VENDA, FRENTES_SEMENTE, classificarRecebivel,
  derivarObrigacoes, mapaTransicao, parseCsvRecebiveis, resumirTransicao,
  validarTarefa } from "../src/lib/competencia.js";
let semente = 20270102;
const rnd = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
const classes = new Set(["entra-dezembro", "ja-recebido-2026", "competencia-2027", "fora"]);
for (let i = 0; i < 2000; i += 1) {
  const perfil = {
    setor: ANEXOS[Math.floor(rnd() * ANEXOS.length)].id,
    uso: FORMAS_VENDA[Math.floor(rnd() * FORMAS_VENDA.length)].id,
    cenario: CENARIOS[Math.floor(rnd() * CENARIOS.length)].id,
    dadosSensiveis: rnd() > 0.5, decideSobrePessoas: rnd() > 0.5,
    atendePublico: rnd() > 0.5, fornecedorExterno: rnd() > 0.5,
  };
  const mapa = mapaTransicao(perfil);
  if (mapa.aindaNaoEhLei !== false) throw new Error("mapa negou a virada registrada");
  if (!["alta", "media", "baixa"].includes(mapa.riscoCaixa)) throw new Error("risco fora do dominio");
  if (derivarObrigacoes(perfil, FRENTES_SEMENTE, "2027-01-02").length !== 6) throw new Error("contagem");
  const ano = 2026 + Math.floor(rnd() * 2);
  const titulo = { empresa: "Empresa Fuzz ME", descricao: "Titulo de fuzz",
    valorCentavos: 1 + Math.floor(rnd() * 1000000),
    emissao: `${ano}-12-10`, recebimentoPrevisto: "2027-02-10",
    situacao: ["a-receber", "recebido", "inadimplente", "cancelado"][Math.floor(rnd() * 4)] };
  if (!classes.has(classificarRecebivel(titulo).classe)) throw new Error("classe fora do dominio");
  const resumo = resumirTransicao([titulo]);
  if (resumo.dasProjetadoCentavos !== null) throw new Error("DAS inventado sem aliquota");
  parseCsvRecebiveis("Empresa Fuzz ME;Titulo;10,00;2026-12-10;2027-02-10;a-receber");
  try { validarTarefa({ titulo: "x".repeat(Math.floor(rnd() * 300)), prazo: "2027-01-20" }); } catch { /* esperado */ }
}
console.log("fuzz OK: 2000 perfis e titulos, invariantes mantidas");
