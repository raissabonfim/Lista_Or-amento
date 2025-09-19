import React, { useState } from "react";
import "./App.css";

function App() {
  const [descricao, setDescricao] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [valorUnitario, setValorUnitario] = useState("");
  const [listaOrcamento, setListaOrcamento] = useState([]);

  const adicionarItem = (event) => {
    event.preventDefault();

    if (!descricao || !quantidade || !valorUnitario) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    const qtd = parseInt(quantidade);

    // 🔥 Correção: remove pontos de milhar e troca vírgula por ponto
    const valUnit = parseFloat(
      valorUnitario.replace(/\./g, "").replace(",", ".")
    );

    const valorTotalItem = qtd * valUnit;

    const novoItem = {
      id: Date.now(),
      descricao,
      quantidade: qtd,
      valorUnitario: valUnit,
      valorTotal: valorTotalItem,
    };

    setListaOrcamento([...listaOrcamento, novoItem]);

    setDescricao("");
    setQuantidade("");
    setValorUnitario("");
  };

  const removerItem = (id) => {
    setListaOrcamento(listaOrcamento.filter((item) => item.id !== id));
  };

  const totalGeral = listaOrcamento.reduce(
    (acumulador, item) => acumulador + item.valorTotal,
    0
  );

  return (
    <div className="container">
      <header>
        <h1>Orçamento</h1>
      </header>

      <main>
        <form onSubmit={adicionarItem} className="form-orcamento">
          <input
            type="text"
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descrição"
          />

          <input
            type="number"
            id="quantidade"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            placeholder="Qtd"
            min="1"
          />

          <input
            type="text"
            id="valorUnitario"
            value={valorUnitario}
            onChange={(e) => setValorUnitario(e.target.value)}
            placeholder="Valor Unitário (R$)"
          />

          <button type="submit" className="btn-add">+</button>
        </form>

        {listaOrcamento.length > 0 && (
          <section className="lista-container">
            <table>
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Qtd</th>
                  <th>Unitário</th>
                  <th>Total</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {listaOrcamento.map((item) => (
                  <tr key={item.id}>
                    <td>{item.descricao}</td>
                    <td>{item.quantidade}</td>
                    <td>
                      {item.valorUnitario.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </td>
                    <td>
                      {item.valorTotal.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </td>
                    <td>
                      <button
                        className="btn-remove"
                        onClick={() => removerItem(item.id)}
                      >
                        ❌
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {listaOrcamento.length > 0 && (
          <div className="total-geral">
            <strong>
              Total Geral:{" "}
              {totalGeral.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </strong>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
