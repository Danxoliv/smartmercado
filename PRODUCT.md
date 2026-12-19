# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Hoje há um usuário (o autor), no celular. A intenção confirmada é que outras pessoas também usem.
A situação típica: depois de uma compra (cupom na mão) ou ao conferir para onde o dinheiro foi.

## Product Purpose
Controle de compras de supermercado (e de outras lojas) a partir de notas fiscais brasileiras. A prioridade
confirmada é **entender onde o dinheiro das compras foi gasto**. Não é app de finanças pessoais: não há caixa,
saldo, projeção nem importação de extrato bancário, e isso não deve voltar.

## Positioning
Lê a própria nota fiscal (QR Code da NFC-e de Goiás, XML de NF-e ou foto) e mostra o gasto item a item,
com categoria e comparação de preço entre lojas, em vez de só o total da compra.

## Operating Context
- PWA instalável, usada no celular; a câmera lê o cupom.
- Fluxo: ler a nota, revisar os itens, salvar, ver o Início (gasto do mês, categorias, tendência).
- Navegação de baixo: Início, Compras, Ler nota (botão central), Comparar, Ajustes. O app abre no Início.
- Sem tela de boas-vindas: o Início vazio já diz o que fazer.

## Capabilities and Constraints
- FastAPI + Firestore + HTML/CSS/JS sem framework, no Vercel; CSP `script-src 'self'` e gráficos em SVG próprio.
- Acesso por um único PIN e um único banco de dados. **Em aberto:** para outras pessoas usarem, faltam contas
  separadas, isolamento de dados e controle de custo da leitura por foto; nada disso existe hoje.
- **Em aberto:** leitor de link NFC-e do DF.
- Leitura por foto depende do Gemini e da cota da chave.

## Brand Commitments
- Nome: SmartMercado.
- Verde profundo sobre creme quente (cartão do mês verde-escuro, atalhos quadrados, rosca por categoria) e a fonte
  Plus Jakarta Sans. Ícones próprios em SVG, traço único.
- Interface em português do Brasil; valores em R$ no formato pt-BR.

## Product Principles
- Mostrar para onde o dinheiro das compras foi antes de qualquer outra coisa.
- Nada é salvo sem o usuário poder revisar.
- Dados pessoais não vão para o repositório.

## Accessibility & Inclusion
Manter o modo escuro e letras e botões grandes, confortáveis para toque no celular (alvos de 44 px ou mais).
Contraste AA nos dois temas; texto de gráfico com 11 px ou mais.
