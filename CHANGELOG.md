# Changelog — calendario-de-conteudo

Formato baseado em Keep a Changelog. Versões publicadas no GitHub Releases.

## [Unreleased]
### Planejado (não lançado)
- Tema claro; importar/exportar JSON com validação visível

## [1.1.3] - 2026-12-25
- Contadores com singular/plural correto ("1 ideia", não "1 ideias").
- Testes automatizados em Node (`node --test tests/app.test.js`) rodando no CI.
- `CHANGELOG.md` padronizado com o histórico real das releases.

## [1.1.2] - 2026-12-22
- Dados do localStorage normalizados ao carregar; aviso se salvar falhar.
- Acessibilidade (teclado, foco visível, aria-labels) e CSV protegido contra injeção de fórmula.

## [1.1.1] - 2026-12-22
- Alerta de atrasado pela data local; importação de backup segura, sem brecha de XSS.

## [1.1.0] - 2026-12-21
- Alerta visual de post atrasado, exportar CSV e README em inglês.

## [1.0.0] - 2026-12-21
- Primeira release pública com ZIP e demo ao vivo.
