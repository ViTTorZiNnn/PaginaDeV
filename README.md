# The Everyday Table v3 | Guia de publicação

## GitHub e Vercel
1. Extraia o ZIP. No GitHub, crie um repositório e envie os arquivos e pastas extraídos juntos. A raiz deve mostrar public/, build.js, README.md e vercel.json. Não envie o ZIP fechado.
2. Na Vercel, importe esse repositório em um novo projeto. Escolha Other e mantenha a raiz na pasta que contém vercel.json. Deixe o arquivo definir o comando node build.js e a saída public. Não há dependências externas para instalar. Use um plano compatível com vendas comerciais.
3. Publique. Abra a URL HTTPS em uma janela privada no celular. Confira se a produção está acessível ao público. Para usar seu domínio na imagem compartilhada do Facebook, configure SITE_URL com a URL pública completa em HTTPS e faça um novo deploy. Sem esse ajuste, o build usa as variáveis automáticas da Vercel quando disponíveis.
4. Divulgue a URL principal para abrir a capa. O sufixo #tour leva ao vídeo, #sample às prévias, #collection aos três livros e #choose aos preços. A automação de comentários e mensagens do Facebook é separada do site. Nunca coloque dados pessoais ou de saúde no link.

## Checkout conectado

O livro principal usa a oferta ec1kzzxn, US$ 9,90, garantia de 7 dias. O checkout abre após um clique usando o script da Hotmart. Se a biblioteca não carregar, a página usa o checkout direto. Para sair da janela, use Close. O link Open in a new tab abre o checkout separado. O preço em moeda local depende da plataforma. O pagamento real e a entrega não foram testados.
O arquivo public/checkout.js tem apenas links públicos. Não use chaves, senhas ou PDFs pagos no repositório. A janela de pagamento usa a biblioteca fornecida pela Hotmart. O cabeçalho de segurança autoriza esse script e o frame de pagamento, com estilos da versão verificada. Se a biblioteca mudar confira a janela e a alternativa direta.

## Coleção conectada
A oferta d05c642r de US$ 13,90 tem garantia de 7 dias. A compra dos três livros usa a janela Hotmart e tem link direto alternativo. Não adicione os mesmos livros no checkout do pacote. Se mudar de oferta, atualize os links em public/checkout.js e os links de contingência em public/index.html.

## Proteção do conteúdo
Apenas trechos foram incluídos no vídeo e nos textos públicos. A marca d’água não bloqueia capturas. Se publicou uma versão anterior, restrinja os deploys antigos e confira o histórico do repositório. Substitua toda a pasta public e publique novamente. Não suba os livros completos.

Confirme a URL após publicar a nova versão. Confira a janela de pagamento também dentro do navegador do Facebook. Verifique dados do vendedor, e-mail, termos, privacidade e reembolso. Não publique avaliações fictícias ou alegações clínicas. Recomenda-se revisão nutricional e teste culinário.

## Segurança e testes
A página é estática e não processa pagamentos, não tem banco, formulários de dados pessoais, pixels e só carrega a biblioteca externa da Hotmart após a escolha de compra. O TLS depende do domínio e da hospedagem. vercel.json configura cabeçalhos de segurança, inclusive CSP, HSTS e restrição de incorporação. Após publicar, verifique o certificado e os cabeçalhos na guia Rede do navegador. Ative autenticação em dois fatores nas contas e revise os acessos. Nenhuma configuração elimina todos os riscos.
Para testar localmente abra public/index.html ou execute python -m http.server 8000 --directory public e acesse http://localhost:8000. O servidor local não simula automaticamente os cabeçalhos da Vercel.

