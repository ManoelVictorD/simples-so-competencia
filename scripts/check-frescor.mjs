import { FONTE } from "../src/lib/competencia.js";
const hoje = new Date().toISOString().slice(0, 10);
console.log(`fonte registrada em ${FONTE.registradoEm}, validade ate ${FONTE.validadeAte}, hoje ${hoje}`);
if (hoje > FONTE.validadeAte) { console.error("FONTE VENCIDA: revisar a virada do Simples (LC 214/2025 e Resolucao CGSN 196/2026)"); process.exit(1); }
console.log("frescor OK");
