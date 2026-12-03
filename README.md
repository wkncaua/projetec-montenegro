# Projetec Montenegro Ltda. — Site institucional

Protótipo de site institucional e catálogo digital, feito com HTML5, CSS3 e JavaScript puro, sem frameworks nem backend.

## Como executar

Abra o arquivo `index.html` no navegador, ou use a extensão Live Server do VS Code.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Home |
| `empresa.html` | Trajetória da empresa |
| `produtos.html` | Catálogo com busca e filtro |
| `produto.html?id=...` | Detalhe do produto |
| `garras.html` | Garras industriais |
| `contato.html` | Contato e orçamento (formulário apenas visual) |

## Organização

- `css/style.css`: estilos; cores e fonte nas variáveis em `:root`.
- `js/main.js`: cabeçalho, rodapé, menu mobile e formulário.
- `js/produtos.js`: dados dos produtos.
- `js/catalogo.js`: busca, filtro e página de detalhe.
- `assets/`: logo e fotos.

## Como editar

- **Textos:** direto nos arquivos HTML; os dos produtos ficam em `js/produtos.js`.
- **Fotos de produto:** coloque o arquivo `.jpeg` em `assets/produtos/` e informe o nome no campo `imagens`.
- **Contatos e CNPJ:** substitua os campos `[a definir]` em `js/main.js`.
