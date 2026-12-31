# Associação São Gabriel

Site estático. Para revisar localmente, execute `python -m http.server 8000 --bind 127.0.0.1` na pasta e abra http://localhost:8000. Para validar o código, execute `node testes.cjs`. O site funciona sem instalar bibliotecas.

## Revisão de 31/12/2026

A revisão cobre os arquivos de interface e dados da página inicial e das unidades. O domínio público não pôde ser validado nesta revisão. O arquivo CNAME indica www.saogabriel.ong.br. Não houve teste de intrusão, verificação de DNS, certificado ou permissões da conta.

| Área | O que mudou |
| --- | --- |
| Segurança | Política de segurança de conteúdo nas duas páginas, scripts locais, bloqueio de objetos, formulários e conexões de script. A política de referência evita enviar a URL de origem ao abrir links. |
| Dados | Cartões e fotos são construídos com elementos do DOM e texto. O parâmetro de unidade é comparado aos IDs cadastrados sem decodificação duplicada. |
| Navegação | O mapa usa o endereço de cada creche. O link de matrícula mantém a unidade e seu telefone. O menu responde a Escape. Há contatos alternativos na página inicial mesmo sem scripts. |
| Privacidade | O aviso descreve a busca e os serviços externos. A posição só é solicitada por ação da pessoa. O site não armazena a posição nem a envia a uma API. Google Fonts continua sendo usado. |

## Prioridades da hospedagem

1. Confirmar a titularidade do domínio, o destino do DNS e a renovação do certificado. Em GitHub Pages, conferir [Enforce HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https). Testar o redirecionamento de HTTP. A localização depende de contexto seguro.
2. Ativar autenticação em dois fatores no GitHub e no registrador. Revisar colaboradores, permissões de publicação e cópias de recuperação. Proteger a branch principal contra alterações sem revisão.
3. Quando a hospedagem ou CDN aceitar cabeçalhos HTTP, configurar CSP com `frame-ancestors 'none'` na resposta, além da política do HTML. Adicionar `X-Content-Type-Options: nosniff` e `Permissions-Policy: geolocation=(self), camera=(), microphone=()`. Conferir as respostas reais. A diretiva frame-ancestors não funciona em meta tags. Avaliar HSTS após confirmar HTTPS em produção.
4. Revisar autorizações de fotos, retirar metadados de localização das imagens antes de publicar e verificar telefones e endereços com cada direção. Todo conteúdo do repositório público pode ser lido por terceiros. Não incluir chaves, cadastros de crianças ou folhas de pagamento individuais.
5. Testar em celular e computador, com permissão de localização aceita e recusada, fonte ampliada, navegação por teclado, fotos e links de contato. Conferir os pinos nos mapas. A precisão dos endereços afeta a ordem das creches.

## Como atualizar

- `dados.js` contém unidades, horários, contatos, caminhos locais das fotos e pontos [latitude, longitude]. As unidades 1, 2 e 7 usam aproximações de logradouro ou CEP (02847-060, 02478-020 e 02652-030). As demais usam os pontos dos links de mapa anteriores. Confirme os portões antes de usar distâncias como orientação precisa.
- `localizador.js` reúne referências dos [96 distritos](https://sites.google.com/view/mapadacidade/br/sp/sao-paulo/distritos) e dos bairros das sete creches. Um classificador de vizinho mais próximo usa similaridade de pares de letras para sugerir grafias. A fórmula de Haversine ordena as unidades em linha reta. O ponto do bairro cadastrado coincide com a respectiva creche. Bairros sem referência podem ser buscados pelo distrito ou pela posição do aparelho. Não há estimativa de trânsito ou percurso a pé.
- `index.html` contém as normas e os salários de referência. Conferir a vigência das normas para o novo ano letivo. Os pagamentos reais são separados, em `remuneracoes` no arquivo de dados, apenas com informações aprovadas por cargo, período e unidade.
- `comum.js` mantém os cartões e a navegação. `app.js` controla a página inicial e `unidade.js` controla os detalhes e a galeria. Atualize as versões dos scripts e do CSS nas duas páginas ao publicar mudanças.
