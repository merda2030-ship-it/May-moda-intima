# May Moda Íntima

Loja estática multipágina feita com HTML, CSS e JavaScript, sem dependências de build.

## Páginas

- `index.html`: início, filtros e vitrine de produtos.
- `produto.html?id=produto-01`: página individual de cada produto; os cartões abrem o item correspondente.
- `sobre.html`, `medidas.html`, `contato.html` e `politicas.html`: páginas separadas com campos de conteúdo para completar.

## Preencher catálogo e imagens

Edite `catalog.js`. Há oito itens de exemplo, um por cartão, com campos para nome, categoria, preço, tamanhos, cor, imagem, descrição e composição. Troque cada valor entre colchetes e `price: null` pelo preço correto em número (por exemplo, `89.90`). Enquanto o preço estiver em branco, a página do produto deixa o botão da sacola desativado.

Coloque as imagens na pasta `imagens` e informe o caminho no campo `image`, por exemplo `imagens/sutia-renda.jpg`. Os cartões usam proporção 3:4 e a página do produto tem área principal e miniaturas.

## Contato e publicação

Preencha WhatsApp, Instagram, e-mail e horários em `contato.js`. O checkout ainda precisa ser conectado ao meio de pagamento/atendimento escolhido. O formulário de novidades é apenas visual até conectar um serviço de e-mail.

Para testar, abra `index.html` no navegador. Também pode publicar todos os arquivos juntos em uma hospedagem estática. Antes de publicar, substitua os textos entre colchetes, revise tamanhos e preços e escreva suas políticas reais.
