# Confirmação final / Final confirmation

14 de dezembro de 2026. A implementação e a documentação foram preparadas primeiro; as verificações começaram apenas na fase final, conforme pedido pelo autor.

## Execução local

Ambiente observado: Windows, Node.js 22.22.3, Astro 7.3.8, Chromium no browser integrado.

| Confirmação | Resultado |
|---|---|
| `npm run check` | 19 ficheiros; 0 erros, 0 avisos e 0 hints |
| `npm test` | 3 testes passaram: limites da órbita, posições do carrossel e contrato bilingue/imagens locais |
| `npm run build` | 39 páginas estáticas geradas |
| `node scripts/validate-build.mjs` | 39 HTML, 1225 referências locais válidas e IDs únicos por página |
| Conteúdo fictício | Dez projetos novos, trinta SVGs locais e ausência dos nomes de projetos, contactos e dados de sessão pesquisados no conteúdo exportável |

Durante a confirmação foi acrescentado `@types/node` como dependência de desenvolvimento e explicitada a inclusão dos seus tipos no TypeScript, porque os testes usam módulos nativos de Node. O check seguinte passou. Não foi acrescentada qualquer dependência de animação ou componente no browser.

## Fluxos observados no browser

- Dez projetos: órbita em 1232 px úteis, todas as capas carregadas.
- Hover de um cartão: representação visual vem ao centro e apresenta o resumo. O botão de origem continua a ser o único acionador daquele cartão na lista.
- Pausa manual: estado e rótulo mudam, e a animação fica pausada.
- Clique no destaque central: abre o diálogo correto com foco inicial em Fechar e scroll do fundo bloqueado.
- Miniaturas: troca entre as três imagens do projeto, incluindo a imagem mobile; a imagem escolhida carregou.
- Escape: fecha o diálogo, devolve o foco ao acionador e desbloqueia o scroll.
- Filtro Aplicação: quatro projetos, automaticamente em carrossel.
- Setas, Home, End e Enter: mudança do projeto atual, atualização do foco e abertura dos detalhes.
- Ligação de detalhe: abre a página correspondente, com as três imagens e conteúdo completo.
- Alternância PT/en-GB: mantém a página do projeto correspondente e permite regressar à galeria no mesmo idioma.
- Cenários de 0, 1, 4 e 13 projetos: carrossel; estado vazio visível com zero projetos; controlos desativados com zero/um projeto.
- Duas galerias: filtros independentes, IDs únicos e diálogo da segunda instância corretamente associado.
- Mobile a 375 px: navegação por botão, abertura do diálogo e fecho; diálogo contido na largura disponível.
- Console recolhida no final: sem erros ou avisos registados.

## Temas e largura

| Largura CSS | Claro | Escuro |
|---:|---|---|
| 375 px | Carrossel, sem overflow horizontal da página | Carrossel, sem overflow |
| 768 px | Carrossel, sem overflow | Carrossel, sem overflow |
| 1024 px | Carrossel, sem overflow | Carrossel, sem overflow |
| 1440 px | Órbita, sem overflow | Órbita, sem overflow |

## Limites da confirmação

Os fluxos reais foram executados em Chromium com rato e teclado e com alteração de viewport. Não foram executados em Safari/Firefox ou num dispositivo físico. O gesto de deslize, a preferência de movimento reduzido e o fallback com JavaScript desativado estão implementados e documentados; não foram emulados dinamicamente nesta sessão. O validador estático confirma os destinos locais, incluindo as ligações do fallback, e não consulta URLs externas.

O projeto Labs de origem não foi substituído nem publicado por esta tarefa. O novo repositório contém apenas a galeria independente, os dados fictícios, os recursos locais e a documentação.

## English

Final checks passed: Astro diagnostics, three native Node tests, the 39-page static build, and 1225 local references with unique IDs. Real browser flows covered orbit hover, centre preview, dialogs, thumbnail switching, Escape/focus return, category fallback, keyboard controls, linked detail pages, both languages, empty/single/large/multiple galleries, mobile-sized dialogs and both themes at four widths. Browser-specific and emulation limits are recorded above; no claim is made about untested physical devices or other browsers.
