import Card from "./Card";
export default function Maturana({ produtos }) {
  return (
    <div>
      <ul>
        {produtos.map((item) => (
          <div key={item.id}>
            <Card nome={item.nome} preco={item.preco} cor={item.cor} />
          </div>
        ))}
      </ul>
    </div>
  );
}
