# Integração / Integration

## Copiar para outro projeto Astro

Mantém estes caminhos relativos em `src/` para não precisares de adaptar imports:

```text
components/OrbitalGallery.astro
components/Icon.astro
scripts/orbital-gallery.ts
scripts/project-carousel.ts
lib/layout.ts
lib/carousel.ts
lib/urls.ts
data/projects.ts
types.ts
styles/orbital-gallery.css
```

Copia também as imagens que usares para `public/images/projects/`. Não precisas das páginas, layout, cenários, cabeçalho, rodapé ou estilos da demonstração. O componente importa o seu próprio CSS e inicializa o motor de interação.

```astro
---
import OrbitalGallery from '../components/OrbitalGallery.astro';
import { getProjects } from '../data/projects';
---
<section aria-labelledby="my-work">
  <h2 id="my-work">Os meus projetos</h2>
  <OrbitalGallery language="pt" projects={getProjects('pt')} id="my-work-gallery" />
</section>
```

Se o teu site já tiver os dados num CMS ou numa Content Collection, transforma-os para o tipo `GalleryProject` antes de passar a prop. As propriedades traduzíveis de `GalleryProject` são strings simples; a estrutura bilingue é apenas uma conveniência da demonstração. Os rótulos de categorias/estados e o texto central são definidos em `galleryConfig`.

Adapta `projectHref()` em `src/data/projects.ts` para as **rotas reais do teu site**. As páginas individuais deste modelo só existem quando copias também as páginas da demonstração; copiar apenas o componente não cria essas rotas. Se usares URLs externas por projeto, acrescenta esse campo ao teu contrato e usa-o no link do diálogo e no fallback sem JavaScript.

Para duas galerias na mesma página, usa IDs diferentes:

```astro
<OrbitalGallery language="pt" projects={applications} id="applications-gallery" />
<OrbitalGallery language="pt" projects={websites} id="websites-gallery" />
```

As categorias ficam isoladas por instância. Não reutilizes o mesmo `id` na mesma página. O componente é inicializado uma vez por elemento. O modelo usa navegação de página completa; integrações com transições de página/SPA devem gerir a inicialização e a limpeza nos seus próprios ciclos de vida.

## Estilos

O contentor recebe a classe `og-scope`; os estilos do componente usam o prefixo `og-`. As únicas regras intencionalmente globais são o bloqueio de scroll do `body` enquanto um diálogo está aberto e a preferência de movimento reduzido. O componente não altera o tema global: recebe variáveis `--gallery-*` de um antepassado.

```css
.portfolio-theme {
  --gallery-background: #f5f7fb;
  --gallery-surface: #fff;
  --gallery-text: #192f4a;
  --gallery-secondary: #435d79;
  --gallery-muted: #526882;
  --gallery-accent: #385fa8;
  --gallery-border: #d3deec;
  --gallery-border-strong: #8ca3c4;
}
```

O exemplo tem cerca de 1232 px úteis num ecrã largo. Se colocares a galeria numa coluna estreita, ela usa corretamente o carrossel. Não forces a órbita por CSS se não existir espaço para o centro e os cartões.

As imagens usam HTML nativo e os ficheiros de `public/`; não precisam de imports por projeto. Para fotografias reais, prepara WebP/AVIF/JPEG dimensionados adequadamente e indica as dimensões no ficheiro de dados. Os SVG do modelo não exigem processamento de imagem.

## English integration notes

Copy the file list above while preserving relative imports, plus your public images. Render `OrbitalGallery` with a localised `GalleryProject[]`. Adapt `projectHref()` to routes that actually exist in your host application; copying the component alone does not generate project pages. Give every instance a distinct `id`.

Theme the component with inherited `--gallery-*` variables. Its CSS includes defaults and does not require the demonstration layout. It uses full-page navigation in this starter; SPA/view-transition integrations must own their lifecycle handling. Other frameworks need an adapted renderer or an embedded static build; this repository does not claim to be a framework-independent package.

Preserve the MIT copyright notice when copying or adapting the component.
