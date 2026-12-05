// import Questao1 from './components/Questão 22/Questão1';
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
import ProjetoP from "./Projeto prático listamap2/ProjetoP.jsx";
function App() {
  return (
    <div>
      {/* <Questao1 /> */}
      {/* <Questao3/> */}
      {/* <Questao4 /> */}
      {/* <Questao5/> */}
      {/* <Questao6/> */}
      {/* <Questao9 /> */}
      {/* <Questao10 /> */}
      {/* <Questao11 /> */}
      {/* <Questao12 /> */}
      {/* <Questao13 /> */}
      {/* <Questao14 /> */}
      {/* <Lista1Q1 />*/}
      <ProjetoP />
      {/* <BrowserRouter>
        <div>
          <Link to="/">Home</Link>
          <Link to="/d">Pornhub</Link>
          <Link to="/*"></Link>
        </div>
        <Routes>
          <Route path="/" element={<H />} />
          <Route path="/d" element={<D />} />
          <Route path="/*" element={<L />} />
        </Routes>
      </BrowserRouter> */}
    </div>
    // / -> Página inicial; * -> Página de erro; arquivo -> Página comum, nem inicial e nem de erro
  );
}

export default App;
