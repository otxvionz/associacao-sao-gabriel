# Site institucional — Associação São Gabriel

Site estático, responsivo e sem dependências de instalação. Basta abrir `index.html` no navegador ou publicar a pasta em uma hospedagem.

## Alterar as informações

Edite apenas o arquivo `dados.js` para trocar:

- nome, descrição, CNPJ e contatos da associação;
- números de impacto;
- nome, bairro, endereço, Google Maps, telefone, e-mail e horários de cada creche;
- fotos de capa e galeria.

Os dados atuais são exemplos e precisam ser substituídos antes da publicação.

## Adicionar fotos

1. Crie a pasta `assets/fotos`.
2. Coloque nela as fotos otimizadas em `.webp` ou `.jpg`.
3. Em `dados.js`, troque, por exemplo:

```js
fotoCapa: "assets/creche-placeholder.svg"
```

por:

```js
fotoCapa: "assets/fotos/creche-sementinha.webp"
```

Faça o mesmo no campo `fotos` de cada unidade.

## Publicar

É possível publicar gratuitamente no Netlify, Cloudflare Pages, GitHub Pages ou em uma hospedagem tradicional. Como não há banco de dados, o formulário orienta o responsável a ligar para a unidade escolhida.

## Arquivos principais

- `index.html`: página institucional e formulário de matrícula;
- `unidade.html`: página dinâmica de cada uma das sete creches;
- `dados.js`: conteúdo editável;
- `styles.css`: identidade visual e responsividade;
- `app.js` e `unidade.js`: busca, navegação, galeria e ligações telefônicas.
