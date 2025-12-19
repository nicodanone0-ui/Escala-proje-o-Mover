import { useState, useEffect } from "react";

const pessoas = [
  "Natália",
  "Nícoly",
  "Gustavo Veriano",
  "Gustavo Rius",
  "Nícolas",
];

export default function EscalasIgreja() {
  const [tab, setTab] = useState("escala");
  const [escalas, setEscalas] = useState([]);
  const [avisos, setAvisos] = useState("Cultos especiais serão avisados aqui.");
  const [instrucoes, setInstrucoes] = useState(
    "Chegue com antecedência e avise em caso de ausência."
  );
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    gerarEscalas();
  }, []);

  function gerarEscalas() {
    const ano = new Date().getFullYear();
    const datas = [];
    const inicio = new Date(ano, 0, 1);
    const fim = new Date(ano, 11, 31);
    let idx = 0;

    for (let d = inicio; d <= fim; d.setDate(d.getDate() + 1)) {
      const diaSemana = d.getDay();
      if (diaSemana === 0 || diaSemana === 3) {
        datas.push({
          data: new Date(d),
          tipo: diaSemana === 0 ? "Domingo" : "Quarta-feira",
          responsavel: pessoas[idx % pessoas.length],
        });
        idx++;
      }
    }
    setEscalas(datas);
  }

  return (
    <div style={{ fontFamily: "Arial", padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>Sistema de Escalas da Igreja</h1>

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <button onClick={() => setTab("escala")}>Escalas</button>{" "}
        <button onClick={() => setTab("avisos")}>Avisos</button>{" "}
        <button onClick={() => setTab("instrucoes")}>Instruções</button>{" "}
        <button onClick={() => setTab("biblia")}>Bíblia</button>{" "}
        <button onClick={() => setAdmin(!admin)}>Painel Admin</button>
      </div>

      {tab === "escala" && (
        <div>
          {escalas.map((e, i) => (
            <div key={i} style={{ borderBottom: "1px solid #ccc", padding: 6 }}>
              <strong>{e.tipo}</strong> –{" "}
              {e.data.toLocaleDateString("pt-BR")} <br />
              Responsável: {e.responsavel}
            </div>
          ))}
        </div>
      )}

      {tab === "avisos" && <p>{avisos}</p>}

      {tab === "instrucoes" && <p>{instrucoes}</p>}

      {tab === "biblia" && (
        <div>
          <p>
            <em>
              "Lâmpada para os meus pés é a tua palavra e luz para o meu caminho."
            </em>
          </p>
          <p>Salmos 119:105</p>
        </div>
      )}

      {admin && (
        <div style={{ marginTop: 20 }}>
          <h2>Painel Administrativo</h2>

          <p>Avisos</p>
          <textarea
            value={avisos}
            onChange={(e) => setAvisos(e.target.value)}
            rows={3}
            style={{ width: "100%" }}
          />

          <p>Instruções</p>
          <textarea
            value={instrucoes}
            onChange={(e) => setInstrucoes(e.target.value)}
            rows={3}
            style={{ width: "100%" }}
          />
        </div>
      )}
    </div>
  );
}
