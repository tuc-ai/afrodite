# Afrodite

O design system do Social App e do Trashout. Uma estrutura só, para web e app. O que muda é o **preset**, o tema que o produto veste: cores, letra e gráficos.

São três, e qualquer produto pode usar qualquer um deles: **Céu** (`ceu`, azul), **Mar** (`mar`, verde-água) e **Hera** (`hera`, verde).

O site, com a marca, os componentes e os exemplos, está em **[afrodite.socialapp.site](https://afrodite.socialapp.site)**.

## Instalar

```bash
pnpm add https://github.com/tuc-ai/afrodite/releases/download/v0.4.0/afrodite-0.4.0.tgz
```

Use o endereço completo. No npm existe outro pacote chamado `afrodite`, que não é nosso.

No site, com React 19 e Tailwind CSS 4:

```css
@import "tailwindcss";
@import "afrodite/css";
@import "afrodite/presets/ceu"; /* ou mar, ou hera */
```

```tsx
import { Button } from 'afrodite'
```

Em app grande com Next, importe um componente por vez (`afrodite/components/button/index`): assim a rota só carrega o que usa. E passe o link do roteador para a página não recarregar:

```tsx
const orders = <IconButton.Expanding linkAs={Link} href="/pedidos" label="Pedidos" icon={<Eye />} />
```

Aviso ou espera que precisa ficar acima de um diálogo aberto vai dentro de `<TopLayer>`. O `Toast` já faz isso.

No app, com React Native:

```tsx
import { AfroditeProvider, Button, ceu } from 'afrodite/native'
```

O passo a passo está em [Começar](https://afrodite.socialapp.site/comecar/).

Até a 0.2 os presets tinham nome de produto. Ao atualizar, troque `social-app` por `mar` e `trashout` por `hera`.

## O que é fixo e o que é do preset

| Fixo, igual em todos                         | Do preset, um por tema      |
| -------------------------------------------- | --------------------------- |
| Partes e comportamento dos componentes       | Escala de 11 cores da marca |
| Nomes dos tokens de cor                      | Tom das superfícies escuras |
| Espaço, cantos, tamanhos de texto, movimento | Cores dos gráficos          |
| Área de toque, foco e contraste mínimo       | Família das letras          |

Um componente nunca pergunta em que produto está. Se um produto precisa de algo diferente e não é tema, a mudança entra na estrutura e vale para todos.

## Trabalhar no repositório

Precisa de Node 24 e pnpm.

```bash
pnpm install
pnpm dev          # pacote em modo watch e o site em http://localhost:3500
pnpm build        # pacote e depois o site
pnpm test
pnpm lint
pnpm check-types  # depois do build: o site lê os tipos do pacote pronto
```

```
packages/afrodite    o pacote
  src/tokens         cores, espaço, texto, movimento e os presets
  src/components     componentes da web, um por pasta
  src/native         componentes do app
  src/icons/glyphs   ícones, um arquivo por desenho, para web e app
  css                gerado a partir dos tokens
apps/site            o site
```

### Criar um preset

1. Crie `packages/afrodite/src/tokens/presets/<nome>.ts` com `definePreset`. O tipo diz tudo o que pode mudar. O nome é de um tema, nunca de um produto.
2. Some o preset à lista em `presets/index.ts`.
3. Rode `pnpm build` para gerar o CSS e faça commit dele.
4. Rode `pnpm test`. Ele mede o contraste dos pares de texto e fundo, no claro e no escuro, e falha se algum ficar abaixo do WCAG AA.

### Publicar uma versão

Mude `version` em `packages/afrodite/package.json` e o endereço em [Instalar](#instalar). Quando isso chega na `main`, o workflow [Check and publish](.github/workflows/site.yml) cria a tag e a versão no GitHub, com o pacote anexado, e depois publica o site. Não crie a tag na mão.
