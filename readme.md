# 🛒 Shopee Cart

Um carrinho de compras interativo feito em Node.js, rodando direto no terminal, com persistencia de dados usando SQLite local (node:sqlite, modulo nativo do Node - sem precisar instalar nenhuma dependencia de banco de dados).

## Funcionalidades

- Catalogo de produtos para escolher
- Adicionar itens ao carrinho (com quantidade escolhida por voce)
- Remover uma unidade de um item
- Remover um item completamente do carrinho
- Visualizar o carrinho atual
- Calcular o valor total do carrinho
- Persistencia em banco de dados: os dados do carrinho nao se perdem ao fechar o programa

## Requisitos

- Node.js versao 22.5 ou superior (para suporte ao modulo nativo node:sqlite)

Verifique sua versao com:

```
node -v
```

## Estrutura do projeto

```
projeto-nodejs-carrinho-shopee/
  package.json
  src/
    index.js          (menu interativo, ponto de entrada)
    db.js             (conexao e criacao das tabelas no SQLite)
    shopee.db         (arquivo do banco, gerado automaticamente)
    services/
      item.js         (criacao/atualizacao de itens no banco)
      cart.js          (logica do carrinho: adicionar, remover, exibir, calcular total)
```

## Como rodar

1. Clone ou baixe este repositorio
2. No terminal, acesse a pasta do projeto:

```
cd projeto-nodejs-carrinho-shopee
```

3. Rode o projeto:

```
node src/index.js
```

Nao e necessario rodar npm install, ja que o projeto nao depende de nenhuma biblioteca externa - tudo e feito com modulos nativos do Node (node:sqlite, node:readline).

Voce pode ver um aviso "ExperimentalWarning: SQLite is an experimental feature..." no terminal. Isso e normal - o modulo node:sqlite ainda e experimental no Node 22, mas funciona perfeitamente para este projeto.

## Como usar

Ao rodar o projeto, um menu aparece no terminal:

```
===== Shopee Cart =====
1. Ver catalogo
2. Adicionar item ao carrinho
3. Remover 1 unidade de um item
4. Remover item completamente
5. Ver carrinho
6. Ver total
0. Sair
===========================
```

Basta digitar o numero da opcao desejada e apertar Enter. O programa guia voce em cada passo (por exemplo, ao escolher "Adicionar item", ele mostra o catalogo disponivel e pede a quantidade).

## Sobre o banco de dados

O projeto usa SQLite como banco de dados local, atraves do modulo nativo node:sqlite. O arquivo shopee.db e criado automaticamente na primeira execucao, dentro da pasta src/.

Duas tabelas sao utilizadas:

| Tabela       | Descricao                                                    |
|--------------|---------------------------------------------------------------|
| items        | Guarda os produtos criados (nome, preco, quantidade)           |
| cart_items   | Guarda os itens que estao no carrinho, referenciando items      |

Como os dados ficam salvos no arquivo shopee.db, o carrinho persiste mesmo depois de fechar o terminal - na proxima vez que voce rodar o projeto, o carrinho continua de onde parou.

Se quiser reiniciar o carrinho do zero, basta apagar o arquivo shopee.db antes de rodar o projeto novamente.

## Tecnologias utilizadas

- Node.js
- node:sqlite - modulo nativo de banco de dados SQLite
- node:readline - modulo nativo para entrada de dados interativa no terminal

## Licenca

Projeto livre para fins de estudo e aprendizado.