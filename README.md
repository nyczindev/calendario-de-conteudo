# 🗓️ Calendário de Conteúdo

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
- 🏷️ Status do post: ideia, rascunho, agendado ou publicado
- 🔎 Busca por título/legenda e filtros por status e plataforma
- 📋 Botão para copiar a legenda e colar direto na rede social
- 💾 Persistência em `localStorage` (os dados ficam salvos no navegador)
- ⬇️⬆️ Exportar e importar backup em JSON
- 📄 Exportar CSV para abrir os posts no Excel/Google Planilhas
- 📊 Contadores no topo: total, ideias, agendados e publicados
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
├── index.html   # estrutura da página
├── style.css    # visual (paleta quente, layout responsivo)
├── app.js       # lógica: CRUD, filtros, busca, localStorage, backup
├── LICENSE       # licença MIT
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
