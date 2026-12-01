
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

const API = "http://localhost:8081/acoes";; // URL do endpoint no Spring Boot

// Os nomes devem ser iguais aos campos retornados pelo Spring Boot.
type Registro = {
  id: number;
  data: string;
  tipo: string;
  aluno: string;
  turma: string;
  previsto: string;
  real: string;
  situacao: string;
  observacao: string;
};

export function HistoricoMensal() {
  const navegar = useNavigate();

  const [lista, setLista] = useState<Registro[]>([]);
  const [filtroMes, setFiltroMes] = useState("Maio");
  const [filtroTurma, setFiltroTurma] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [tema, setTema] = useState("Claro");

  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril",
    "Maio", "Junho", "Julho", "Agosto",
    "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const menu = [
    { id: 1, nome: "Alertas Pendentes", rota: "/alertasPendentes" },
    { id: 2, nome: "Anexo de atestado", rota: "/anexoAtestados" },
    { id: 3, nome: "Cadastrar Aluno", rota: "/cadastroalunos" },
    { id: 4, nome: "Histórico Semanal", rota: "/historicoSemanal" },
    { id: 5, nome: "Histórico Mensal", rota: "/historicoMensal" },
    { id: 6, nome: "Início", rota: "/paginainicio" },
  ];

  // GET - Buscar registros no Spring Boot
  function carregar() {
    setCarregando(true);
    setErro("");
function carregar() {
  setCarregando(true);
  setErro("");

  fetch(API)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Erro HTTP: ${res.status}`);
      }

      return res.json();
    })
    .then((dados) => {
      const registros: Registro[] = dados.map((acao: any) => ({
        id: acao.id,
        data: acao.dataOcorrencia,
        tipo:
          acao.tipoOcorrencia === "ATRASO"
            ? "Atraso"
            : acao.tipoOcorrencia === "SAIDA_ANTECIPADA"
            ? "Saída Antecipada"
            : acao.tipoOcorrencia,
        aluno: String(acao.idAluno ?? ""),
        turma: String(acao.idTurma ?? ""),
        previsto: "Não informado",
        real: acao.horaOcorrencia ?? "",
        situacao: acao.tipoOcorrencia ?? "",
        observacao: acao.observacao ?? "",
      }));

      setLista(registros);
    })
    .catch((error) => {
      console.error("Erro ao carregar ocorrências:", error);
      setErro("Não foi possível carregar os registros.");
    })
    .finally(() => {
      setCarregando(false);
    });
}
  }
  // Executa quando a página abre
  useEffect(() => {
    carregar();
  }, []);

  // Filtrar registros pelo mês e pela turma
  const registrosFiltrados = lista.filter((registro) => {
 const mesRegistro =
  meses[Number(registro.data.split("-")[1]) - 1];
    const mesOk =
      filtroMes === "" || mesRegistro === filtroMes;

    const turmaOk =
      filtroTurma === "" || registro.turma === filtroTurma;

    return mesOk && turmaOk;
  });

  // Calcular os cards automaticamente
  const totalAtrasos = registrosFiltrados.filter(
    (r) => r.tipo === "Atraso"
  ).length;

  const totalSaidas = registrosFiltrados.filter(
    (r) => r.tipo === "Saída Antecipada"
  ).length;

  const totalRegistros = registrosFiltrados.length;

  const dias = new Set(
    registrosFiltrados.map((r) => r.data)
  ).size;

  const media = dias > 0
    ? (totalRegistros / dias).toFixed(1)
    : "0";

  // Turmas disponíveis
  const turmas = [...new Set(lista.map((r) => r.turma))];

  // Resumo por turma
  const resumoTurmas = turmas.map((turma) => {
    const registros = registrosFiltrados.filter(
      (r) => r.turma === turma
    );

    return {
      turma,
      atrasos: registros.filter(
        (r) => r.tipo === "Atraso"
      ).length,
      saidas: registros.filter(
        (r) => r.tipo === "Saída Antecipada"
      ).length,
    };
  });

  const escuro = tema === "Escuro";

  const fundo = escuro ? "bg-gray-900" : "bg-gray-100";
  const painel = escuro
    ? "bg-gray-800 border-gray-700"
    : "bg-white border-gray-300";

  const texto = escuro ? "text-gray-100" : "text-gray-900";
  const textoMedio = escuro ? "text-gray-300" : "text-gray-700";

  const campo = escuro
    ? "bg-gray-700 border-gray-600 text-white"
    : "bg-white border-gray-300 text-gray-700";

  const borda = escuro ? "border-gray-600" : "border-gray-300";

  const cabecalho = escuro
    ? "bg-gray-700 text-gray-100"
    : "bg-gray-100 text-gray-700";

  return (
    <main className={`flex min-h-screen ${fundo}`}>

      {/* MENU LATERAL */}
      <aside className="bg-blue-950 text-white w-44 shrink-0 flex flex-col items-center py-3 px-2">

        <button
          onClick={() => navegar(-1)}
          className="self-start text-2xl mb-4"
        >
          ↩
        </button>

        <img
          className="rounded-full w-24 h-24 object-cover mb-6"
          src="https://valeindependente.com.br/wp-content/uploads/2016/04/logo-oficial-sanico.jpg"
          alt="Logo"
        />

        {menu.map((item) => (
          <Link
            key={item.id}
            to={item.rota}
            className={`block w-full text-left text-xs px-2 py-2 mb-5 rounded transition hover:bg-blue-800 ${
              item.nome === "Histórico Mensal"
                ? "bg-blue-800"
                : ""
            }`}
          >
            {item.nome}
          </Link>
        ))}

      </aside>

      {/* CONTEÚDO */}
      <div className="flex-1 min-w-0 p-6">

        <div className={`${painel} border rounded-md w-full min-h-screen p-8`}>

          {/* CABEÇALHO */}
          <div className="flex flex-wrap justify-between items-center gap-4 mb-10">

            <div className="flex items-center gap-4">
              <span className="text-3xl">📅</span>

              <div>
                <h1 className={`text-2xl ${texto}`}>
                  Histórico Mensal de Atrasos e Saídas Antecipadas
                </h1>

                <p className={`text-xs ${textoMedio}`}>
                  Acompanhe os atrasos e saídas antecipadas dos alunos no mês.
                </p>
              </div>
            </div>

            <div>
              <label className={`text-xs ${textoMedio}`}>
                Tema

                <select
                  value={tema}
                  onChange={(e) => setTema(e.target.value)}
                  className={`block w-28 h-8 px-2 mt-1 border rounded ${campo}`}
                >
                  <option value="Claro">Claro</option>
                  <option value="Escuro">Escuro</option>
                </select>
              </label>
            </div>

          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mb-8">

            <div className="bg-blue-300 rounded-lg p-4 min-h-32 flex flex-col justify-between">
              <p className="text-xs text-gray-900">Atrasos no mês</p>
              <p className="text-4xl text-center text-gray-900">
                {totalAtrasos}
              </p>
              <p className="text-xs text-gray-900">Total de atrasos</p>
            </div>

            <div className="bg-green-300 rounded-lg p-4 min-h-32 flex flex-col justify-between">
              <p className="text-xs text-gray-900">Total de registros</p>
              <p className="text-4xl text-center text-gray-900">
                {totalRegistros}
              </p>
              <p className="text-xs text-gray-900">
                Atrasos e saídas
              </p>
            </div>

            <div className="bg-yellow-200 rounded-lg p-4 min-h-32 flex flex-col justify-between">
              <p className="text-xs text-gray-900">Média de registros por dia</p>
              <p className="text-4xl text-center text-gray-900">
                {media}
              </p>
              <p className="text-xs text-gray-900">
                Saídas: {totalSaidas}
              </p>
            </div>

          </div>

          {/* FILTROS */}
          <div className="flex flex-wrap gap-6 mb-8">

            <select
              value={filtroMes}
              onChange={(e) => setFiltroMes(e.target.value)}
              className={`w-full max-w-56 h-9 px-2 border rounded text-xs ${campo}`}
            >
              <option value="">Todos os meses</option>

              {meses.map((mes) => (
                <option key={mes} value={mes}>
                  {mes}
                </option>
              ))}
            </select>

            <select
              value={filtroTurma}
              onChange={(e) => setFiltroTurma(e.target.value)}
              className={`w-full max-w-56 h-9 px-2 border rounded text-xs ${campo}`}
            >
              <option value="">Todas as turmas</option>

              {turmas.map((turma) => (
                <option key={turma} value={turma}>
                  {turma}
                </option>
              ))}
            </select>

            <button
              onClick={carregar}
              className="bg-blue-800 text-white px-4 py-2 rounded text-xs hover:bg-blue-900"
            >
              Atualizar registros
            </button>

          </div>

          {/* TABELA PRINCIPAL */}
          <div className="flex flex-col xl:flex-row gap-8">

            <div className={`flex-1 min-w-0 overflow-x-auto border ${borda} rounded`}>

              <table className={`w-full min-w-[700px] text-xs text-left border-collapse ${textoMedio}`}>

                <thead className={cabecalho}>
                  <tr>
                    {[
                      "Data",
                      "Tipo",
                      "Aluno",
                      "Turma",
                      "Horário previsto",
                      "Horário real",
                      "Atraso/Antecipação",
                      "Observação",
                    ].map((coluna) => (
                      <th
                        key={coluna}
                        className={`border ${borda} px-3 py-2`}
                      >
                        {coluna}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>

                  {carregando ? (
                    <tr>
                      <td colSpan={8} className="text-center py-8">
                        Carregando registros...
                      </td>
                    </tr>
                  ) : erro ? (
                    <tr>
                      <td colSpan={8} className="text-center py-8 text-red-500">
                        {erro}
                      </td>
                    </tr>
                  ) : registrosFiltrados.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-8">
                        Nenhum registro encontrado.
                      </td>
                    </tr>
                  ) : (
                    registrosFiltrados.map((registro) => (
                      <tr key={registro.id}>

                        <td className={`border ${borda} px-3 py-2`}>
                          {registro.data}
                        </td>

                        <td className={`border ${borda} px-3 py-2`}>
                          {registro.tipo}
                        </td>

                        <td className={`border ${borda} px-3 py-2`}>
                          {registro.aluno}
                        </td>

                        <td className={`border ${borda} px-3 py-2`}>
                          {registro.turma}
                        </td>

                        <td className={`border ${borda} px-3 py-2`}>
                          {registro.previsto}
                        </td>

                        <td className={`border ${borda} px-3 py-2`}>
                          {registro.real}
                        </td>

                        <td className={`border ${borda} px-3 py-2`}>
                          {registro.situacao}
                        </td>

                        <td className={`border ${borda} px-3 py-2`}>
                          {registro.observacao}
                        </td>

                      </tr>
                    ))
                  )}

                </tbody>
              </table>

            </div>

            {/* RESUMO POR TURMA */}
            <div className="flex flex-col gap-6 xl:w-80 shrink-0">

              <div className={`border ${borda} rounded overflow-hidden`}>

                <h2 className={`p-3 font-semibold text-sm ${texto}`}>
                  Resumo por turma
                </h2>

                <table className={`w-full text-xs text-left border-collapse ${textoMedio}`}>

                  <thead className={cabecalho}>
                    <tr>
                      <th className={`border ${borda} px-3 py-2`}>
                        Turma
                      </th>

                      <th className={`border ${borda} px-3 py-2`}>
                        Atrasos
                      </th>

                      <th className={`border ${borda} px-3 py-2`}>
                        Saídas
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {resumoTurmas.map((linha) => (
                      <tr key={linha.turma}>

                        <td className={`border ${borda} px-3 py-2`}>
                          {linha.turma}
                        </td>

                        <td className={`border ${borda} px-3 py-2`}>
                          {linha.atrasos}
                        </td>

                        <td className={`border ${borda} px-3 py-2`}>
                          {linha.saidas}
                        </td>

                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

              <Link
                to="/historicoSemanal"
                className="bg-blue-800 text-white text-center p-3 rounded hover:bg-blue-900 text-sm"
              >
                Ir para Histórico Semanal →
              </Link>

            </div>

          </div>

        </div>
      </div>

    </main>
  );
}
