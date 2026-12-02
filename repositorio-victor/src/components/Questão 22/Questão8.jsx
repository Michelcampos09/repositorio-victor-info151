// O filter() é preferível ao splice() pois ele filtra pelo ID e tira o item que o user apertar
//respeitando a imutabilidade do array como pedido no react.
//Já o splice mudaria, atualizaria o array original, não respeitando as regras do react e não
//mudaria o estado na tela.
