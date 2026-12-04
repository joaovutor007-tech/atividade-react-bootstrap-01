import "bootstrap/dist/css/bootstrap.min.css";
import Cabecalho from "./components/Cabecalho";
import CartaoPerfil from "./components/CartaoPerfil";
import Rodape from "./components/Rodape";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Cabecalho />
      <main className="container my-4 flex-grow-1">
        <CartaoPerfil />
      </main>
      <Rodape />
    </div>
  );
}

export default App;