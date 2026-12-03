
import { useState } from "react";
import { Link, useNavigate } from "react-router";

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

// REGISTROS FICTÍCIOS PARA SIMULAÇÃO
const registrosExemplo: Registro[] = [
  {
    id: 1,
    data: "2026-05-04",
    tipo: "Atraso",
    aluno: "João Pedro",
    turma: "6º A",
    previsto: "07:00",
    real: "07:25",
    situacao: "25 minutos de atraso",
    observacao: "Atraso por motivo de transporte."
  },
  {
    id: 2,
    data: "2026-05-05",
    tipo: "Saída Antecipada",
    aluno: "Maria Eduarda",
    turma: "7º B",
    previsto: "12:00",
    real: "11:15",
    situacao: "45 minutos de antecipação",
    observacao: "Saída autorizada pelo responsável."
  },
  {
    id: 3,
    data: "2026-05-06",
    tipo: "Atraso",
    aluno: "Lucas Gabriel",
    turma: "8º A",
    previsto: "07:00",
    real: "07:18",
    situacao: "18 minutos de atraso",
    observacao: "Chegou após o início da aula."
  },
  {
    id: 4,
    data: "2026-05-08",
    tipo: "Atraso",
    aluno: "Ana Clara",
    turma: "6º B",
    previsto: "07:00",
    real: "07:35",
    situacao: "35 minutos de atraso",
    observacao: "Atraso justificado pelo responsável."
  },
  {
    id: 5,
    data: "2026-05-11",
    tipo: "Saída Antecipada",
    aluno: "Pedro Henrique",
    turma: "9º A",
    previsto: "12:00",
    real: "11:30",
    situacao: "30 minutos de antecipação",
    observacao: "Consulta médica."
  },
  {
    id: 6,
    data: "2026-05-12",
    tipo: "Atraso",
    aluno: "Gabriela Souza",
    turma: "7º A",
    previsto: "07:00",
    real: "07:12",
    situacao: "12 minutos de atraso",
    observacao: "Atraso ocasional."
  },
  {
    id: 7,
    data: "2026-05-14",
    tipo: "Saída Antecipada",
    aluno: "Rafael Oliveira",
    turma: "8º B",
    previsto: "12:00",
    real: "11:40",
    situacao: "20 minutos de antecipação",
    observacao: "Responsável buscou o aluno."
  },
  {
    id: 8,
    data: "2026-05-18",
    tipo: "Atraso",
    aluno: "Beatriz Lima",
    turma: "6º A",
    previsto: "07:00",
    real: "07:20",
    situacao: "20 minutos de atraso",
    observacao: "Problemas no transporte escolar."
  },
  {
    id: 9,
    data: "2026-05-20",
    tipo: "Atraso",
    aluno: "Matheus Costa",
    turma: "9º B",
    previsto: "07:00",
    real: "07:10",
    situacao: "10 minutos de atraso",
    observacao: "Chegada após o horário."
  },
  {
    id: 10,
    data: "2026-05-22",
    tipo: "Saída Antecipada",
    aluno: "Isabela Martins",
    turma: "7º B",
    previsto: "12:00",
    real: "11:00",
    situacao: "60 minutos de antecipação",
    observacao: "Saída autorizada pela direção."
  }
];

export function HistoricoMensal() {
  const navegar = useNavigate();

  const [lista, setLista] = useState<Registro[]>(registrosExemplo);
  const [filtroMes, setFiltroMes] = useState("Maio");
  const [filtroTurma, setFiltroTurma] = useState("");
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

  // FILTRAR REGISTROS PELO MÊS E PELA TURMA
  const registrosFiltrados = lista.filter((registro) => {
    const mesRegistro =
      meses[Number(registro.data.split("-")[1]) - 1];

    const mesOk =
      filtroMes === "" || mesRegistro === filtroMes;

    const turmaOk =
      filtroTurma === "" || registro.turma === filtroTurma;

    return mesOk && turmaOk;
  });

  // CALCULAR OS CARDS AUTOMATICAMENTE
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

  // TURMAS DISPONÍVEIS
  const turmas = [...new Set(lista.map((r) => r.turma))];

  // RESUMO POR TURMA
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

  // TEMA CLARO E ESCURO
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
              onClick={() => setLista([...registrosExemplo])}
              className="bg-blue-800 text-white px-4 py-2 rounded text-xs hover:bg-blue-900"
            >
              Restaurar registros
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

                  {registrosFiltrados.length === 0 ? (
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
