// Regressao CLS: aviso, faixa de numeros e fonte nascem
// pre-renderizados no HTML com o conteudo da virada, para nao
// deslocar o painel apos a primeira pintura. Cenarios e opcoes sao
// repovoados pelo main.js, que limpa os selects antes de preencher.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const main = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");

test("aviso da virada pre-renderizado com norma e data", () => {
  assert.ok(html.includes("<strong>Virada registrada.</strong>"));
  assert.ok(html.includes("DAS vencendo em 20/01/2027"));
  assert.ok(html.includes("LC 214/2025, art. 517, e Resolução CGSN 196/2026"));
});

test("faixa de numeros e fonte pre-renderizados", () => {
  assert.ok(html.includes('id="faixa-entra">R$ 57.480,40<'));
  assert.ok(html.includes('<p id="fonte-texto">LC 214/2025'));
  assert.ok(html.includes("o DAS projetado fica não publicado"));
  assert.ok(html.indexOf('id="cenarios"') < html.indexOf('class="fonte"'));
});

test("estados iniciais e limpeza de selects sem duplicar", () => {
  assert.ok(html.includes('id="carregando-obrigacoes" role="status" hidden'));
  assert.ok(html.includes('id="vazio-tarefas"'));
  assert.ok(html.includes('id="vazio-trilha" hidden'));
  assert.ok(main.includes('$("setor").replaceChildren();'));
  assert.ok(main.includes('$("uso").replaceChildren();'));
});
