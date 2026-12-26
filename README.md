<p align="center"><img src="docs/banner.png" alt="Calendário de Conteúdo" width="100%"></p>

<p align="center"><a href="https://github.com/nyczindev/calendario-de-conteudo/releases"><img alt="Release" src="https://img.shields.io/github/v/release/nyczindev/calendario-de-conteudo?label=release&color=8a4b2a"></a> <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg"></a> <a href="#tecnologias"><img alt="HTML/CSS/JS" src="https://img.shields.io/badge/HTML%20%2F%20CSS%20%2F%20JS-puro-f59e0b.svg"></a> <a href="https://nyczindev.github.io/calendario-de-conteudo/"><img alt="Demo ao vivo" src="https://img.shields.io/badge/demo-ao%20vivo-22c55e.svg"></a></p>

<p align="center"><strong><a href="https://nyczindev.github.io/calendario-de-conteudo/">▶️ Abrir a demo</a></strong> · <strong><a href="https://github.com/nyczindev/calendario-de-conteudo/releases/latest">⬇ Baixar a release</a></strong></p>


<p align="center">🌐 <a href="README_EN.md">English version</a></p>

App web para pequenos negócios planejarem os posts das redes sociais:
anotar ideias, escrever legendas, marcar datas e acompanhar o que já foi
publicado. Feito com **HTML, CSS e JavaScript puro** — sem framework,
sem build e sem servidor.

**▶️ Demo ao vivo:** https://nyczindev.github.io/calendario-de-conteudo/

![Screenshot do Calendário de Conteúdo](docs/screenshot.png)

## Por que eu fiz

Muito pequeno negócio posta "quando lembra", porque planilha de conteúdo
é chata de manter no celular. Quis criar uma ferramenta simples, que abre
no navegador e já funciona, e ao mesmo tempo praticar os fundamentos da
web: manipulação do DOM, eventos, formulários e persistência local.

## Funcionalidades

- ➕ Criar, editar, duplicar e excluir posts (título, legenda, plataforma, data e status)
- ⚠️ Alerta de post atrasado (data passou e ainda não publicou), no cartão e nos contadores
- 🏷️ Status do post: ideia, rascunho, agendado ou publicado
- 🔎 Busca por título/legenda e filtros por status e plataforma
- 📋 Botão para copiar a legenda e colar direto na rede social
- 💾 Persistência em `localStorage` (os dados ficam salvos no navegador)
- ⬇️⬆️ Exportar e importar backup em JSON
- 📄 Exportar CSV para abrir os posts no Excel/Google Planilhas
- 📊 Contadores no topo: total, ideias, agendados, publicados e atrasados
- 📱 Layout responsivo (funciona bem no celular)

## Tecnologias

- **HTML5** semântico
- **CSS3** (variáveis, grid, flexbox e media queries — sem biblioteca)
- **JavaScript** puro (ES6+: `addEventListener`, template literals,
  `localStorage`, Clipboard API)

## Como rodar

Não precisa instalar nada:

```bash
# 1. Clone o repositório
git clone https://github.com/nyczindev/calendario-de-conteudo.git
cd calendario-de-conteudo

# 2. Abra o index.html no navegador
#    (dois cliques no arquivo já funciona)
```

Se preferir servir com um servidor local (opcional):

```bash
python -m http.server 8000
# depois abra http://localhost:8000 no navegador
```

Na primeira visita o app mostra 2 posts de exemplo para você entender
como funciona — pode editar ou apagar sem medo.

> ⚠️ Os dados ficam no `localStorage` do navegador usado. Para não perder
> nada ao trocar de aparelho ou limpar o navegador, use **Exportar JSON**
> e guarde o arquivo; depois é só **Importar JSON** no outro lugar.

## Estrutura do projeto

```text
calendario-de-conteudo/
├── index.html              # estrutura da página
├── style.css               # visual (paleta quente, layout responsivo)
├── app.js                  # lógica: CRUD, filtros, busca, localStorage, backup
├── docs/                   # banner, screenshot e imagem de compartilhamento
├── .github/                # template de pull request
├── CONTRIBUTING.md         # como contribuir
├── LICENSE                 # licença MIT
├── README_EN.md            # English version
└── README.md
```

## Limitações

- Os dados ficam no `localStorage` do navegador: trocar de aparelho ou
  limpar os dados do navegador apaga os posts (por isso existe o backup
  em JSON).
- Sem login nem sincronização: é uma ferramenta pessoal, de um aparelho só.
- Ainda não publica automaticamente nas redes sociais — ela planeja e
  organiza; postar continua sendo manual (com o botão de copiar legenda).

## O que eu aprendi / próximos passos

- Manipular o DOM e reagir a eventos sem framework
- Guardar estado no `localStorage` e sincronizar com a tela
- Escapar texto do usuário antes de jogar no HTML (evitar quebra/XSS)
- Pensar o visual para um público real, não só "funcionar"

Próximos passos que quero explorar: visão de calendário mensal,
arrastar e soltar para mudar a data do post e, mais para frente, uma
versão com login e banco de dados para acessar de vários aparelhos.

## Changelog

- **v1.1.3** (25/12/2026) — contadores com singular/plural correto ("1 ideia"), testes automatizados em Node rodando no CI e `CHANGELOG.md` padronizado
- **v1.1.2** (22/12/2026) — favicon, meta tags de compartilhamento e acessibilidade.
- **v1.1.1** (22/12/2026) — alerta de atrasado pela data local e importação de backup segura, sem brecha de XSS
- **v1.1.0** (21/12/2026) — ⚠️ Alerta de post atrasado (data passou e ainda não publicou), no cartão e nos contadores
- **v1.0.0** (21/12/2026) — primeira versão pública, com release para download.
