# Orbital Gallery Template

![Capa do Orbital Gallery Template com a galeria orbital, o carrossel e a janela de detalhes de um projeto.](docs/images/orbital-gallery-template-cover.png)

[English documentation](README.en.md)

Uma galeria de projetos Astro com cartões em órbita, aproximação animada ao centro e detalhes num `dialog` nativo. Com poucos projetos ou pouco espaço, os mesmos cartões passam automaticamente para carrossel. Extraída da galeria de DG Labs, por **Daniel Garcia**, com exemplos inteiramente fictícios e licença MIT.

## Começar

Requisitos: Node.js **22.12 ou superior** e npm.

```bash
git clone https://github.com/dangarcia71/orbital-gallery-template.git
cd orbital-gallery-template
npm ci
npm run dev
```

Abre o endereço indicado pelo Astro. Para usar outra porta: `npm run dev -- --port 4324`.

Também podes escolher **Use this template → Create a new repository** no GitHub para começar com um repositório teu, sem o histórico deste projeto.

## O que está incluído

- Dez projetos fictícios, com capas e duas imagens secundárias por projeto.
- Órbita elíptica 2D, rotação lenta, flutuação e destaque central em hover/foco.
- Clique, Enter ou Espaço abrem os detalhes; Fechar, Escape ou clique no fundo devolvem o foco ao cartão.
- Filtros por categoria, contagem, pausa/retoma e pausa fora do ecrã.
- Carrossel com controlos laterais, contador, setas do teclado, Home/End e deslize por toque.
- Temas claro/escuro, movimento reduzido, PT-PT e en-GB.
- Páginas de projeto funcionais e alternativa de leitura sem JavaScript.
- Exemplos de galeria completa, poucos projetos, um projeto, estado vazio, mais de 12 projetos e duas instâncias independentes.

Na galeria completa, os dez cartões distribuem-se pela órbita e deixam o centro livre para a apresentação.

![Dez projetos fictícios dispostos em órbita à volta da apresentação central.](docs/images/galeria-orbital-completa-pt.png)

Não há React, biblioteca de animação, serviço remoto, backend, fonte externa ou conta a configurar. O Astro e as ferramentas de desenvolvimento são dependências npm; a interação no browser usa APIs nativas.

## Trocar o conteúdo

**O ficheiro principal de edição é [`src/data/projects.ts`](src/data/projects.ts).** Contém os textos gerais, categorias, estados e lista de projetos. O mesmo registo alimenta PT/EN, cartões, detalhes e páginas individuais.

Para cada projeto:

1. Define um `slug` único, sem espaços, e o `title`.
2. Escolhe `category` e `status` entre as chaves de `galleryConfig`, ou acrescenta novas chaves com os dois rótulos traduzidos.
3. Edita `description`, `tags`, `imageNote` e `details` nos dois idiomas. `stack` é a lista de tecnologias, separada dos temas.
4. Copia as imagens para `public/images/projects/` e atualiza `cover` e `gallery`. Os caminhos começam por `/images/projects/`, sem o prefixo `public`.
5. Indica `width` e `height` reais e descreve cada imagem em `alt.pt` e `alt.en`. Uma capa representa um projeto; as imagens de `gallery` aparecem apenas nos detalhes.

```ts
{
  slug: 'meu-projeto',
  title: 'O meu projeto',
  category: 'application',
  status: 'published',
  description: { pt: 'O problema que resolve.', en: 'The problem it solves.' },
  tags: [{ pt: 'Educação', en: 'Education' }],
  stack: ['Astro', 'TypeScript'],
  imageNote: { pt: 'Contexto das imagens.', en: 'Image context.' },
  cover: {
    src: '/images/projects/meu-projeto.webp', width: 1200, height: 750,
    alt: { pt: 'Descrição da capa.', en: 'Cover description.' },
  },
  gallery: [],
  details: [{ pt: 'Contexto e decisões do projeto.', en: 'Project context and decisions.' }],
}
```

Acrescenta ou remove objetos da lista `projects`; não é preciso alterar o componente nem criar páginas à mão. Podes usar `gallery: []`, nenhuma tag ou nenhum projeto. As ilustrações SVG incluídas não representam produtos ou trabalho para clientes reais.

Ao abrir um cartão, o `dialog` reúne as imagens secundárias, a descrição, os temas e a ligação do projeto.

![Janela de detalhes do projeto fictício Lumina Tasks, com imagens, descrição e ligação.](docs/images/detalhes-projeto-lumina-tasks-pt.png)

## Usar no teu projeto Astro

O [guia de integração](docs/INTEGRATION.md) indica os ficheiros a copiar e mostra como adaptar os links e os dados.

```astro
---
import OrbitalGallery from './OrbitalGallery.astro';
import { getProjects } from '../data/projects';
---
<OrbitalGallery language="pt" projects={getProjects('pt')} id="portfolio" />
```

| Prop | Predefinição | Utilização |
|---|---|---|
| `projects` | Obrigatória | Lista de `GalleryProject`, já traduzida |
| `language` | `pt` | `pt` ou `en` |
| `id` | `work-gallery` | Identificador único na página; obrigatório diferenciá-lo se houver várias galerias |
| `orbitPeriod` | `64` | Duração de uma volta, em segundos; usa valores positivos e lentos |

## Órbita ou carrossel?

A órbita aparece quando existem **6 a 12 projetos distintos**, a galeria tem **1120 px úteis ou mais** e o browser suporta o motion path utilizado. Todos os restantes casos usam carrossel, incluindo filtros que deixam menos de seis projetos. Não se repetem imagens para preencher o círculo.

Ao passar o rato ou focar um cartão, esse projeto aproxima-se do centro para mostrar uma pré-visualização.

![Um cartão de projeto ampliado no centro da galeria orbital.](docs/images/galeria-orbital-projeto-em-destaque-pt.png)

Com mais de doze projetos, o carrossel apresenta um projeto de cada vez e mantém os controlos de navegação disponíveis.

![Carrossel com o projeto central e botões para percorrer treze projetos.](docs/images/carrossel-mais-de-doze-projetos-pt.png)

Com apenas um projeto, mantém a mesma apresentação sem sugerir navegação para cartões inexistentes.

![Carrossel com um único projeto e controlos de navegação desativados.](docs/images/carrossel-projeto-unico-pt.png)

O movimento reduzido mantém a apresentação disponível, sem rotação, flutuação ou deslocações não essenciais. O botão de pausa é independente da preferência do sistema. Em mobile não há órbita apertada: toque, botões ou teclado percorrem o carrossel.

O limite de largura em `src/lib/layout.ts` e a container query de `src/styles/orbital-gallery.css` devem permanecer iguais. Mantém estes valores se não pretendes redesenhar a geometria.

## Personalização visual

Edita [`src/styles/theme.css`](src/styles/theme.css) para mudar cores, fontes e os dois temas. O componente recebe variáveis `--gallery-*` e tem valores predefinidos próprios. Não necessita dos estilos do site Labs.

```css
.minha-galeria {
  --gallery-accent: #385fa8;
  --gallery-background: #f5f7fb;
  --gallery-surface: #fff;
  --gallery-text: #192f4a;
}
```

Aplica estas variáveis num antepassado do componente. Usa tokens coerentes nos dois temas. A duração da órbita pode ser alterada pela prop `orbitPeriod`, sem editar as animações.

## Compilar e publicar

```bash
npm run check
npm test
npm run build
npm run test:site
npm run preview
```

`dist/` contém o site estático completo. Publica o **conteúdo** dessa pasta no alojamento que escolheres. Não é necessário um servidor Node em produção.

Para alojar numa subpasta, configura `base` em `astro.config.mjs`, por exemplo `base: '/orbital-gallery-template'`, e compila novamente. Os caminhos locais da demonstração acompanham esse `base`. Para GitHub Pages, configura também `site` com o teu domínio e usa o processo de publicação estática da tua preferência; este modelo não cria automaticamente um site público.

## Estrutura

```text
src/
  components/OrbitalGallery.astro  # componente completo
  scripts/orbital-gallery.ts      # seleção, centro, filtros e detalhes
  scripts/project-carousel.ts    # carrossel, teclado e toque
  lib/layout.ts                  # condições da órbita
  lib/carousel.ts                # posições sem duplicação
  data/projects.ts               # conteúdo e rótulos editáveis
  data/scenarios.ts              # exemplos da demonstração
  styles/orbital-gallery.css      # apresentação do componente
  styles/theme.css               # cores e fontes da demonstração
public/images/projects/          # imagens locais fictícias
```

## Limites e acessibilidade

Este é um componente **Astro**, com uma demonstração estática completa. Não é um pacote React/Vue nem um Web Component. As APIs de interação são nativas, mas outras stacks precisam de adaptar a renderização ou incorporar a demonstração estática. Não se inclui um formulário de contacto: a janela apresentada é um `dialog` de informação do projeto.

O estado selecionado não move o botão que está sob o rato; apenas uma camada visual vem ao centro. Isso evita oscilações do hover. Os cartões não são clonados como novos controlos focáveis. Os detalhes têm gestão nativa do foco, Escape e regresso ao acionador.

Os testes automatizados verificam as regras de composição e o contrato dos exemplos. A validação real das interações continua a precisar de um browser. O relatório de confirmação desta versão fica em [docs/VALIDATION.md](docs/VALIDATION.md).

## Licença e autoria

MIT © 2026 **Daniel Garcia**. Podes usar, modificar e distribuir o código e os recursos fictícios, mantendo o aviso da licença. Consulta [LICENSE](LICENSE) e [NOTICE.md](NOTICE.md).
