# SnowDev

Site institucional em português, feito com HTML, CSS e JavaScript. A página apresenta o desenvolvimento de sites sob medida, cinco marcas fictícias, recursos personalizáveis, etapas do projeto e contato comercial gerenciado pelo responsável. Nenhum exemplo é apresentado como trabalho para cliente real.

## Acessar o portfólio

[SnowDev](https://snowyy777.github.io/SnowDev/) reúne cinco demonstrações navegáveis.

- [Burger House](https://snowyy777.github.io/SnowMenu/) · Cardápio
- [Royal Barber](https://snowyy777.github.io/SnowBarber/) · Barbearia
- [Urban Wear](https://snowyy777.github.io/SnowShop/) · Loja de roupas
- [Flora Jardim](https://snowyy777.github.io/SnowFlora/) · Floricultura
- [Happy Paws](https://snowyy777.github.io/SnowPet/) · Pet shop

## Execução

Na pasta que contém os cinco repositórios, execute `python3 -m http.server 8765 --bind 127.0.0.1` e abra [a página local](http://127.0.0.1:8765/SnowDev/). Não há compilação, bibliotecas de interface ou carregamento remoto de fontes. A página institucional funciona sozinha. Para abrir as demonstrações locais, mantenha os respectivos diretórios ao lado de SnowDev. SnowMenu abre sua publicação já existente.

## Estrutura e manutenção

- `index.html` reúne o menu, o conteúdo, o modelo dos cards e o diálogo de visualização. O link de contato abre o aplicativo de e-mail. O visitante decide se envia a mensagem.
- `style.css` contém a tipografia local, os pontos de adaptação para telas maiores e os estilos de movimento reduzido.
- `app.js` reúne os dados das demonstrações, seus destinos, a navegação no carrossel, a troca de capturas e a cópia do endereço de e-mail. A página não envia formulários nem salva dados do visitante.
- Em `assets/`, as capturas em WebP seguem o padrão `NomeDoProjeto.webp` e `NomeDoProjeto-mobile.webp`. Atualize as duas ao mudar a página inicial da demonstração. Capture a interface real após o carregamento de imagens e fontes em 1280 × 840 e 390 × 844, sem barras de rolagem.

## Testes

Abra cada captura, alterne computador e celular e use Esc para voltar. Confira o acesso às cinco demonstrações, os painéis de funcionalidades, o menu e o endereço comercial. Teste Tab e Shift+Tab, zoom e movimento reduzido.

O roteiro automatizado usa Node.js e Playwright Core apenas nos testes. Em um perfil isolado do Chromium com CDP em localhost, execute na raiz de SnowDev com o servidor local já ativo

```sh
npm install --ignore-scripts --no-save --package-lock=false playwright-core@1.66.1
CDP_URL=http://127.0.0.1:9224 BASE_URL=http://127.0.0.1:8765/SnowDev/ node tests/portfolio.cjs
```

Com o conjunto disponível, use `CHECK_LINKS=1` para validar também a resposta HTTP e a marca de cada destino. O teste simula a área de transferência e não envia e-mails.

## Créditos

- Marca original fornecida pela SnowDev em `references/logo.png`, reenquadrada e otimizada para o cabeçalho e favicon em `assets/logo.webp`.
- Paisagem em `assets/cume.webp` criada para o projeto com a ferramenta integrada de geração de imagens da OpenAI. Ícones de interface em SVG desenhados para este site.
- Fonte [Manrope](https://fontsource.org/fonts/manrope), versão variável latina, distribuída sob [SIL Open Font License 1.1](assets/OFL.txt).
- Capturas próprias das demonstrações SnowMenu, SnowBarber, SnowShop, SnowFlora e SnowPet. As fontes das fotografias e as licenças constam na documentação de cada demonstração.

## Publicação automática

O fluxo em [pages.yml](.github/workflows/pages.yml) requer que a origem do GitHub Pages seja GitHub Actions. A cada envio para `main` ou execução manual, o fluxo valida os scripts e testa o site no Chrome em um subdiretório. Só depois publica o HTML, CSS, JavaScript e a pasta `assets`. Os testes e a documentação ficam fora do site. A autenticação usa as permissões temporárias do Actions.
