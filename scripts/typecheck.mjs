// Typecheck de contratos (sem dependencia nova): confere em tempo de
// execucao os tipos publicos do dominio e do servidor.
import * as dominio from "../src/lib/competencia.js";
import * as servidor from "../src/server.mjs";
const funcoes = ["alertas", "alertasTransicao", "classificarRecebivel",
  "derivarObrigacoes", "exportarCsv", "exportarRecebiveisCsv",
  "fluxoMensal2027", "formatarData", "formatarReais", "mapaTransicao",
  "parseCsvRecebiveis", "prontidao", "registrarEvento", "resumirTransicao",
  "urgencia", "validarItem", "validarPerfil", "validarRecebivel", "validarTarefa"];
const problemas = [];
for (const nome of funcoes) {
  if (typeof dominio[nome] !== "function") problemas.push(`dominio.${nome} nao e funcao`);
}
for (const nome of ["criarEstado", "criarServidor"]) {
  if (typeof servidor[nome] !== "function") problemas.push(`servidor.${nome} nao e funcao`);
}
if (!Array.isArray(dominio.FRENTES_SEMENTE) || dominio.FRENTES_SEMENTE.length !== 6) {
  problemas.push("FRENTES_SEMENTE nao tem as 6 frentes");
}
if (!Array.isArray(dominio.ANEXOS) || !dominio.ANEXOS.length) problemas.push("ANEXOS vazio");
if (dominio.FONTE?.aindaNaoEhLei !== false) problemas.push("FONTE.aindaNaoEhLei nao e false (virada registrada)");
if (dominio.FONTE?.dasVencimento !== "2027-01-20") problemas.push("FONTE.dasVencimento divergente da fonte");
const estado = servidor.criarEstado();
if (!(estado.tenants instanceof Map)) problemas.push("criarEstado().tenants nao e Map");
if (problemas.length) { console.error(problemas.join("\n")); process.exit(1); }
console.log(`typecheck OK: ${funcoes.length + 2} funcoes e 4 contratos de dados conferidos`);
