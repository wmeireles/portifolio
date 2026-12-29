# Portfólio e blog de Willian Meireles

React, com artigos e newsletter em Markdown e projetos carregados do GitHub.

## Rodar

    npm install
    npm start          # desenvolvimento, mostra rascunhos
    npm run build      # produção, sem rascunhos

## Publicar um artigo ou uma edição da newsletter

    npm run new -- "Título"              # artigo
    npm run new -- "Título" newsletter   # newsletter

1. Edite o arquivo criado em `content/posts/`.
2. Preencha `summary` e `tags` e apague `draft: true`.
3. Faça commit e push.

Com o `npm start` aberto, rode `npm run content` depois de editar para atualizar a página.
Imagens vão em `public/images/` e são usadas como `![texto](/images/foto.png)`.

## Configuração

| Variável | Para quê |
| --- | --- |
| `SITE_URL` | Endereço do site, usado nos links do RSS (na Vercel é detectado sozinho) |
| `REACT_APP_NEWSLETTER_URL` | Endereço de cadastro do serviço de e-mail; mostra o formulário de inscrição |

Destaques da página inicial: lista `FEATURED` em `src/pages/Home.js`.

## Trazer a newsletter do LinkedIn (toda segunda)

1. Abra o artigo publicado no LinkedIn, selecione o texto (sem o título) e aperte Ctrl+C.
2. Rode, na pasta do projeto:

       npm run importar -- "Título da edição" https://link-do-artigo --publicar

Sem `--publicar`, o arquivo é só criado, para você conferir antes. O link é opcional.
