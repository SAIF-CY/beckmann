# Beckmann — Móveis Odontológicos

Site estático da Beckmann, separado do projeto SAIFEN. Inclui a landing,
o catálogo de produtos e a abertura 3D.

## Rodar

```bash
npm start                 # http://localhost:4175
npm run start:local       # só nesta máquina (127.0.0.1)
npm run start:porta       # porta 8080
```

O servidor é apenas para desenvolvimento local. O site não tem build: os
arquivos HTML, CSS, JS e imagens são servidos diretamente.

## Estrutura

```
index.html          landing e catálogo
abertura.html       abertura 3D + tela de texto
styles.css          estilos da landing
script.js           animações, menu e UI
catalogo.js         filtros, busca, modal e orçamento
produtos.js         catálogo e links dos produtos
server.mjs          servidor local (porta 4175)
vendor/three.min.js Three.js local (sem depender de CDN)
assets/             imagens do site
```

## Abertura

A abertura roda uma vez por sessão. A landing grava a chave
`beckmann-intro-v2` no `sessionStorage`; links com `#âncora` entram direto
na seção. Para rever a abertura, use `?abertura=1`. Se o celular estiver com
"reduzir movimento" ativo, o 3D é substituído pela tela de texto; para forçar
o 3D nesse caso, use `?abertura=1&motion=full`.

A transição de saída da abertura usa uma dissolução para o papel e a landing
recebe uma chegada suave.

## Movimento

A rolagem entre âncoras e o menu mobile usam uma animação própria, com
cancelamento se você tocar ou rolar durante o movimento. O site respeita a
preferência do sistema por menos movimento; para forçar a experiência completa,
use `?motion=full` (a escolha fica salva no navegador) e `?motion=system` para
voltar ao padrão.

## Publicar

Por ser estático, pode ser publicado no GitHub Pages usando a raiz deste
repositório como origem. O `server.mjs` não é usado em produção e não há
redirect de servidor: `index.html` é a página inicial da Beckmann.

Site publicado em <https://saif-cy.github.io/beckmann/>.
