// import Questao1 from './components/Questão 22/Questão1';
import Erro from "./aula private marywanna/Erro.jsx";
import Questao10 from "./components/Questão 22/Questão10";
import Questao11 from "./components/Questão 22/Questão11";
import Questao12 from "./components/Questão 22/Questão12";
import Questao13 from "./components/Questão 22/Questão13";
import Questao14 from "./components/Questão 22/Questão14";
import Questao3 from "./components/Questão 22/Questão3";
import Questao4 from "./components/Questão 22/Questão4";
import Questao5 from "./components/Questão 22/Questão5";
import Questao6 from "./components/Questão 22/Questão6";
import Questao9 from "./components/Questão 22/Questão9";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import H from "./aula0312/H.jsx";
import D from "./aula0312/D.jsx";
import L from "./aula0312/L.jsx";
// import ProjetoP from "./Projeto prático listamap2/ProjetoP.jsx";
import Vicente from "./aula private marywanna/Vicente.jsx";
import Maturana from "./aula private marywanna/Maturana.jsx";
const produtos = [
  { id: 1, nome: "Milho", preco: 10, cor: "blue" },
  { id: 2, nome: "Manteiga", preco: 5, cor: "red" },
  { id: 3, nome: "Bolo", preco: 27.99, cor: "brown" },
];
function App() {
  return (
    <div>
      <BrowserRouter>
        <Link to="/">Lista de tarefas</Link>
        <br />
        <Link to="/maturana">Card de keke</Link>

        <Routes>
          <Route path="/" element={<Vicente />} />
          <Route path="/maturana" element={<Maturana produtos={produtos} />} />
          <Route path="*" element={<Erro />} />
        </Routes>
      </BrowserRouter>
    </div>
    // / -> Página inicial; * -> Página de erro; arquivo -> Página comum, nem inicial e nem de erro
  );
}

export default App;
