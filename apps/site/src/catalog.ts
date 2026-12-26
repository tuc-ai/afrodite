/** One line for each component: what it is, when to use it and when to reach for something else. */
export type Entry = {
  slug: string
  name: string
  about: string
  use: string
  avoid: string
  /** Also in `afrodite/native`. */
  native?: true
}

export const catalog: readonly { group: string; items: readonly Entry[] }[] = [
  {
    group: 'Ações',
    items: [
      {
        slug: 'button',
        name: 'Button',
        about: 'Faz uma coisa quando a pessoa clica.',
        use: 'O texto diz o que vai acontecer: “Salvar alterações”, “Enviar convite”. Um botão cheio por tela; os outros ficam em contorno ou sem fundo.',
        avoid: 'Para ir a outra página, use um link com a aparência do botão (asChild).',
        native: true,
      },
      {
        slug: 'icon-button',
        name: 'IconButton',
        about: 'Botão que mostra só o ícone.',
        use: 'Em barras e linhas de tabela, onde o texto não cabe. O label é obrigatório: é ele que o leitor de tela fala.',
        avoid:
          'Se o ícone deixa dúvida, use Button com texto ou a versão Expanding, que abre o nome ao passar o mouse.',
      },
      {
        slug: 'copy-button',
        name: 'CopyButton',
        about: 'Copia um valor e avisa que copiou.',
        use: 'Ao lado de códigos, links e chaves que a pessoa vai colar em outro lugar.',
        avoid: 'Não confirme com um Toast também: o botão já mostra que copiou.',
      },
      {
        slug: 'segmented-button',
        name: 'SegmentedButton',
        about: 'Duas a quatro opções lado a lado, uma ligada.',
        use: 'Para trocar o recorte do que está na tela, como dia, semana e mês.',
        avoid: 'Com mais de quatro opções ou textos longos, use Select.',
      },
      {
        slug: 'toggle-group',
        name: 'ToggleGroup',
        about: 'Escolha única desenhada como botões, com o comportamento de rádio.',
        use: 'Para alternar o modo de ver, como cartões ou lista. As setas do teclado trocam a opção.',
        avoid: 'Para ligar ou desligar uma coisa só, use Switch.',
      },
    ],
  },
  {
    group: 'Campos',
    items: [
      {
        slug: 'text-field',
        name: 'TextField',
        about: 'Campo de texto com nome, ajuda e erro ligados entre si.',
        use: 'O nome fica sempre visível acima do campo. O erro diz como resolver.',
        avoid:
          'O placeholder é só um exemplo. Ele some quando a pessoa digita, então nada importante mora ali.',
        native: true,
      },
      {
        slug: 'money-field',
        name: 'MoneyField',
        about: 'Valor em dinheiro, formatado enquanto a pessoa digita.',
        use: 'Entrega o valor como texto decimal, pronto para a API, sem erro de arredondamento.',
        avoid: 'Para quantidade ou porcentagem, use TextField com inputMode numérico.',
      },
      {
        slug: 'select',
        name: 'Select',
        about: 'Uma opção de uma lista curta.',
        use: 'De cinco a quinze opções conhecidas. Dentro há um select nativo, então funciona com qualquer formulário.',
        avoid: 'Lista longa pede busca: use Combobox.',
      },
      {
        slug: 'multi-select',
        name: 'MultiSelect',
        about: 'Várias opções de uma lista, com contagem.',
        use: 'Em filtros, quando ajuda saber quantos itens cada opção tem.',
        avoid: 'Com até cinco opções fixas, Checkbox mostra tudo sem precisar abrir.',
      },
      {
        slug: 'combobox',
        name: 'Combobox',
        about: 'Escolha com busca, inclusive no servidor.',
        use: 'Para listas longas: pessoas, cidades, fornecedores. Aceita uma opção ou várias.',
        avoid: 'Se cabem todas na tela, Select é mais direto.',
      },
      {
        slug: 'date-picker',
        name: 'DatePicker',
        about: 'Dia, dia com hora ou intervalo.',
        use: 'Quando o dia da semana importa ou a escolha é um período.',
        avoid: 'Data de nascimento é mais rápida de digitar: use TextField com máscara.',
      },
      {
        slug: 'checkbox',
        name: 'Checkbox',
        about: 'Marca uma ou mais opções.',
        use: 'Em formulários, quando a escolha só vale depois de salvar.',
        avoid: 'Se o efeito é na hora, use Switch.',
      },
      {
        slug: 'switch',
        name: 'Switch',
        about: 'Liga e desliga na hora.',
        use: 'Em configurações que valem no momento do toque.',
        avoid: 'Se ainda falta apertar Salvar, use Checkbox.',
        native: true,
      },
      {
        slug: 'otp-input',
        name: 'OtpInput',
        about: 'Código de verificação, um dígito por casa.',
        use: 'Aceita colar o código inteiro e recebe a sugestão do teclado do celular.',
        avoid: 'Não use para senha nem para código com letras.',
      },
      {
        slug: 'file-dropzone',
        name: 'FileDropzone',
        about: 'Recebe um arquivo por clique ou arrastando.',
        use: 'Diga os formatos e o limite antes. A recusa explica o motivo.',
        avoid: 'Não esconda o limite para mostrar só no erro.',
      },
    ],
  },
  {
    group: 'Dados',
    items: [
      {
        slug: 'table',
        name: 'Table',
        about: 'Linhas e colunas, com ordenação e rolagem lateral.',
        use: 'Para comparar itens pelas mesmas características. A tabela desenha; quem busca e pagina é a sua tela.',
        avoid: 'Com um item só, use a lista de definições do SectionCard.',
      },
      {
        slug: 'chart',
        name: 'Chart',
        about: 'Linha, coluna, barra, rosca, radar, dispersão, medidor e mais.',
        use: 'Até seis séries, nas cores do preset. Todo gráfico tem legenda e lê bem sem a cor.',
        avoid: 'Um número sozinho não precisa de gráfico: use KpiCard.',
      },
      {
        slug: 'kpi-card',
        name: 'KpiCard',
        about: 'Um número que importa e para onde ele foi.',
        use: 'O tom da variação é seu: espera subindo é ruim, venda subindo é bom.',
        avoid: 'Mais de quatro na mesma linha e nenhum se destaca.',
      },
      {
        slug: 'chip',
        name: 'Chip',
        about: 'Situação de um item, em cor e palavra.',
        use: 'Em tabelas e cartões: “Em dia”, “Atrasado”. A palavra vem sempre junto da cor.',
        avoid: 'Não é botão. Para filtrar com um toque, use SegmentedButton.',
        native: true,
      },
      {
        slug: 'badge',
        name: 'Badge',
        about: 'Etiqueta curta que marca uma característica.',
        use: 'Para o que não muda o tempo todo: “Novo”, “Beta”.',
        avoid: 'Para situação que muda, use Chip.',
      },
      {
        slug: 'avatar',
        name: 'Avatar',
        about: 'As iniciais de uma pessoa.',
        use: 'Ao lado do nome. Sem nome, mostra o ícone de pessoa.',
        avoid: 'Sozinho ele não identifica ninguém. Mantenha o nome por perto.',
        native: true,
      },
      {
        slug: 'rating',
        name: 'Rating',
        about: 'Nota de zero a cinco em estrelas.',
        use: 'Com a nota escrita ao lado e quantas pessoas avaliaram.',
        avoid: 'É só leitura. Não use para coletar a nota.',
      },
      {
        slug: 'tree',
        name: 'Tree',
        about: 'Itens dentro de itens, com abrir e fechar.',
        use: 'Para pastas e quadros. As setas do teclado andam pela árvore.',
        avoid: 'Com um nível só, é uma lista.',
      },
    ],
  },
  {
    group: 'Retorno',
    items: [
      {
        slug: 'toast',
        name: 'Toast',
        about: 'Aviso breve de que algo aconteceu.',
        use: 'Depois de uma ação que deu certo, de preferência com “Desfazer”.',
        avoid: 'Se a pessoa precisa resolver algo, o aviso não pode sumir: use NoticeCard.',
      },
      {
        slug: 'notice-card',
        name: 'NoticeCard',
        about: 'Recado que fica na tela até ser resolvido.',
        use: 'Perto do assunto, com o próximo passo escrito.',
        avoid: 'Dois recados juntos já brigam pela atenção. Mostre o mais urgente.',
      },
      {
        slug: 'state-notice',
        name: 'StateNotice',
        about: 'O que aparece quando a lista está vazia, falhou ou é restrita.',
        use: 'Explique o que vai aparecer ali e ofereça o primeiro passo.',
        avoid: 'Vazio, erro e sem permissão são situações diferentes. Não use o mesmo texto para as três.',
      },
      {
        slug: 'page-feedback',
        name: 'PageFeedback',
        about: 'Página inteira de aviso: não encontrada, fora do ar, sem acesso.',
        use: 'Quando não sobrou nada para mostrar na página.',
        avoid: 'Se só um bloco falhou, use StateNotice naquele bloco.',
      },
      {
        slug: 'skeleton',
        name: 'Skeleton',
        about: 'O contorno do que está chegando.',
        use: 'Com o mesmo formato do conteúdo, para nada pular quando ele chega.',
        avoid: 'Abaixo de 300 ms ele só pisca. Espere um pouco antes de mostrar.',
      },
      {
        slug: 'spinner',
        name: 'Spinner',
        about: 'Uma concha que respira enquanto carrega.',
        use: 'Quando não dá para saber o formato do que vem.',
        avoid: 'Se você sabe o formato, use Skeleton.',
      },
    ],
  },
  {
    group: 'Camadas',
    items: [
      {
        slug: 'modal',
        name: 'Modal',
        about: 'Janela sobre a página, feita com o dialog do navegador.',
        use: 'Para uma tarefa curta que precisa de atenção inteira.',
        avoid: 'Conteúdo longo ou com muitas etapas merece uma página.',
      },
      {
        slug: 'form-dialog',
        name: 'FormDialog',
        about: 'Modal com um formulário dentro.',
        use: 'Até uns cinco campos. Enter envia, Esc fecha.',
        avoid: 'Não abra outro modal a partir dele.',
      },
      {
        slug: 'alert-dialog',
        name: 'AlertDialog',
        about: 'Pede confirmação antes do que não tem volta.',
        use: 'Diga o que se perde e repita a ação no botão: “Excluir quadro”.',
        avoid: 'Se dá para desfazer, faça logo e ofereça “Desfazer” num Toast.',
      },
      {
        slug: 'drawer',
        name: 'Drawer',
        about: 'Painel que entra pelo lado e mantém a página à vista.',
        use: 'Para ver ou editar um item sem perder a lista.',
        avoid: 'Uma pergunta de sim ou não cabe num AlertDialog.',
      },
      {
        slug: 'popover',
        name: 'Popover',
        about: 'Caixa presa ao elemento que a abriu.',
        use: 'Para opções e detalhes curtos. Fecha com Esc ou clicando fora.',
        avoid: 'Se é só uma explicação de uma linha, use Tooltip.',
      },
      {
        slug: 'tooltip',
        name: 'Tooltip',
        about: 'Uma linha de explicação ao passar o mouse ou focar.',
        use: 'Para dizer o que um botão faz.',
        avoid: 'No celular não há mouse. O que é essencial vai escrito na tela.',
      },
    ],
  },
  {
    group: 'Navegação',
    items: [
      {
        slug: 'tabs',
        name: 'Tabs',
        about: 'Partes do mesmo assunto, uma por vez.',
        use: 'Até seis, com nomes de uma ou duas palavras.',
        avoid: 'Se a pessoa precisa comparar as partes, mostre todas.',
      },
      {
        slug: 'pagination',
        name: 'Pagination',
        about: 'Anda pelas páginas de uma lista.',
        use: 'Quando faz sentido voltar a uma página certa.',
        avoid: 'Se cabe tudo em uma página, não mostre.',
      },
      {
        slug: 'stepper',
        name: 'Stepper',
        about: 'Onde a pessoa está em um processo.',
        use: 'De três a cinco etapas com ordem fixa.',
        avoid: 'Se dá para pular de uma para outra, são Tabs.',
      },
      {
        slug: 'page-header',
        name: 'PageHeader',
        about: 'Título, descrição e ações da página.',
        use: 'Uma vez por página, com a ação principal à direita.',
        avoid: 'Mais de duas ações viram um menu.',
      },
    ],
  },
  {
    group: 'Estrutura',
    items: [
      {
        slug: 'card',
        name: 'Card',
        about: 'Junta o que é de um mesmo item.',
        use: 'Em coleções de itens parecidos, como times ou quadros.',
        avoid: 'Card dentro de card. Use espaço ou uma linha.',
        native: true,
      },
      {
        slug: 'section-card',
        name: 'SectionCard',
        about: 'Um bloco de página com título e ações.',
        use: 'Para os dados de um detalhe, em pares de nome e valor.',
        avoid: 'Se a página só tem um bloco, ele não precisa de borda.',
      },
      {
        slug: 'disclosure-panel',
        name: 'DisclosurePanel',
        about: 'Mostra e esconde um bloco, e lembra da escolha.',
        use: 'Para indicadores que nem todo mundo quer ver sempre.',
        avoid: 'Não esconda aí algo de que a pessoa precisa para seguir.',
      },
    ],
  },
]

export const entries = catalog.flatMap(({ group, items }) => items.map((item) => ({ ...item, group })))
