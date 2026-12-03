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
| `faq.html` | Perguntas frequentes |
| `contato.html` | Contato e orçamento (formulário apenas visual) |

## Organização

- `css/style.css`: estilos; cores e fonte nas variáveis em `:root`.
- `js/main.js`: cabeçalho, rodapé, menu mobile e formulário.
- `js/produtos.js`: dados dos produtos.
- `js/catalogo.js`: busca, filtro e página de detalhe.
- `assets/`: logo, fotos e vídeo institucional (`assets/video/`).

## Como editar

- **Textos:** direto nos arquivos HTML; os dos produtos ficam em `js/produtos.js`.
- **Fotos de produto:** coloque o arquivo `.jpeg` em `assets/produtos/` e informe o nome no campo `imagens`.
- **FAQ:** cada pergunta é um bloco `<details>` em `faq.html`. Respostas ainda não confirmadas levam `data-provisorio` e o selo "a confirmar"; ao confirmar, remova os dois.
- **Contatos e CNPJ:** substitua os campos `[a definir]` em `js/main.js`.

## Teste de mapa de calor (Microsoft Clarity)

1. Crie um projeto gratuito em https://clarity.microsoft.com e copie o ID do projeto.
2. Cole o ID em `CLARITY_ID`, no topo de `js/main.js`.
3. Publique o site (GitHub Pages) e envie a cada participante um link com `?p=P1`, `?p=P2`... para filtrar as sessões por pessoa.
