const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const elemento = () => ({
  addEventListener() {}, classList: { toggle() {} }, dataset: {},
  innerHTML: "", textContent: "", value: "", focus() {},
});
const contexto = {
  console,
  document: { getElementById: elemento, querySelectorAll: () => [] },
  localStorage: { getItem: () => null, setItem() {} },
  URL, Blob, confirm: () => true,
};
vm.createContext(contexto);
vm.runInContext(fs.readFileSync("app.js", "utf8") +
  ";globalThis.__api = { rotuloContagem, escaparHtml, normalizarPosts, formatarData };", contexto);
const { rotuloContagem, escaparHtml, normalizarPosts, formatarData } = contexto.__api;

test("singular com 1 item", () => assert.equal(rotuloContagem(1, "ideia", "ideias"), "ideia"));
test("plural com 0 e com vários", () => {
  assert.equal(rotuloContagem(0, "ideia", "ideias"), "ideias");
  assert.equal(rotuloContagem(3, "agendado", "agendados"), "agendados");
});
test("escaparHtml neutraliza tags", () =>
  assert.equal(escaparHtml("<b>x</b>"), "&lt;b&gt;x&lt;/b&gt;"));
test("normalizarPosts descarta item inválido", () =>
  assert.equal(normalizarPosts([{ titulo: "ok", status: "ideia" }, null, "x"]).length, 1));
test("formatarData mostra dia/mês/ano", () =>
  assert.match(formatarData("2026-12-25"), /25\/12\/2026/));
