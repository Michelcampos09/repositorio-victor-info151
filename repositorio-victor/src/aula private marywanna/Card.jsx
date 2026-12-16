import { useState } from "react";

export default function Card({ nome, preco, cor }) {
  const [qtd, setQtd] = useState(0);
  const add = () => {
    setQtd(qtd + 1);
  };
  const unadd = () => {
    setQtd(qtd - 1);
    if (qtd === 0) {
      setQtd(0);
    }
  };
  return (
    <div style={{ padding: "5px", borderRadius: "5px", backgroundColor: cor }}>
      <h2>{nome}</h2>
      <button onClick={add}>+</button>
      <p>{qtd}</p>
      <button onClick={unadd}>-</button>
      <h3>Preço: R${preco}</h3>
      <p>
        {qtd === 0
          ? "Nenhum item no carrinho"
          : `Total: R$${(preco * qtd).toFixed(2)}`}
      </p>
    </div>
  );
}
