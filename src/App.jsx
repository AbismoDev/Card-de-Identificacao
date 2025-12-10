import { useState } from "react";
import "./App.css";

import UserDetails from "./components/UserDetails/UserDetails";

function App() {
  let [pessoa] = useState([
    { id: 1, nome: "Wellington", idade: 25, profissao: "Operador de Caixa" },
    { id: 2, nome: "Wendell", idade: 17, profissao: "Desempregado" },
    { id: 3, nome: "Nycolas", idade: 20, profissao: "Estoquista" },
  ]);

  return (
    <>
      <h1>Lista de Pessoas</h1>
      {pessoa.map((pessoa) => (
        <UserDetails
          key={pessoa.id}
          nome={pessoa.nome}
          idade={pessoa.idade}
          profissao={pessoa.profissao}
        />
      ))}
    </>
  );
}

export default App;
