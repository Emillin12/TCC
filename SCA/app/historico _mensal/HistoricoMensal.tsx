import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";

type AcaoAPI = {
  id: number;
  idAluno: number;
  idTurma?: number | null;
  dataOcorrencia: string;
  horaOcorrencia: string;
  tipoOcorrencia: string;
  justificativa?: string | null;
  observacao?: string | null;
};

type AlunoAPI = {
  id: number;
  nome: string;
  turma?: string | null;
  turno?: string | null;
};

type TurmaAPI = {
  id: number;
  nome: string;
  serie?: string | null;
  turno?: string | null;
};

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

function calcularDiferencaMinutos(previsto: string, real: string): number | null {
  const [hPrev, mPrev] = previsto.split(":").map(Number);
  const [hReal, mReal] = real.split(":").map(Number);

  if (
    Number.isNaN(hPrev) ||
    Number.isNaN(mPrev) ||
    Number.isNaN(hReal) ||
    Number.isNaN(mReal)
  ) {
    return null;
  }

  return Math.abs(hReal * 60 + mReal - (hPrev * 60 + mPrev));
}

function obterHorarioPrevisto(turno?: string | null, ehAtraso?: boolean): string {
  const t = (turno ?? "").toUpperCase();
  if (t === "TARDE") {
    return ehAtraso ? "13:00" : "17:30";
  }
  if (t === "NOITE") {
    return ehAtraso ? "19:00" : "22:30";
  }
  if (t === "INTEGRAL") {
    return ehAtraso ? "07:00" : "16:30";
  }
  return ehAtraso ? "07:00" : "12:00";
}

export function HistoricoMensal() {
  const API_ACOES = "http://localhost:8081/acoes";
  const API_ALUNOS = "http://localhost:8081/alunos";
  const API_TURMAS = "http://localhost:8081/turmas";

  const navegar = useNavigate();

  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril",
    "Maio", "Junho", "Julho", "Agosto",
    "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const mesAtualNome = meses[new Date().getMonth()];

  const [lista, setLista] = useState<Registro[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const [filtroMes, setFiltroMes] = useState(mesAtualNome);
  const [filtroTurma, setFiltroTurma] = useState("");
  const [tema, setTema] = useState("Claro");

  async function carregarDados() {
    setCarregando(true);
    setErro(null);

    try {
      const [resAcoes, resAlunos, resTurmas] = await Promise.all([
        fetch(API_ACOES),
        fetch(API_ALUNOS),
        fetch(API_TURMAS),
      ]);

      if (!resAcoes.ok) {
        throw new Error(`Erro ao carregar ocorrências (${resAcoes.status})`);
      }

      const dadosAcoes = await resAcoes.json();
      const dadosAlunos = resAlunos.ok ? await resAlunos.json() : [];
      const dadosTurmas = resTurmas.ok ? await resTurmas.json() : [];

      const listaAcoes: AcaoAPI[] = Array.isArray(dadosAcoes)
        ? dadosAcoes
        : dadosAcoes.content ?? [];
      const listaAlunos: AlunoAPI[] = Array.isArray(dadosAlunos)
        ? dadosAlunos
        : dadosAlunos.content ?? [];
      const listaTurmas: TurmaAPI[] = Array.isArray(dadosTurmas)
        ? dadosTurmas
        : dadosTurmas.content ?? [];

      const mapaAlunos = new Map<number, AlunoAPI>();
      listaAlunos.forEach((aluno) => {
        mapaAlunos.set(Number(aluno.id), aluno);
      });

      const mapaTurmas = new Map<number, TurmaAPI>();
      listaTurmas.forEach((turma) => {
        mapaTurmas.set(Number(turma.id), turma);
      });

      const registrosMapeados: Registro[] = listaAcoes.map((acao) => {
        const alunoObj = mapaAlunos.get(Number(acao.idAluno));
        const turmaObj =
          acao.idTurma !== undefined && acao.idTurma !== null
            ? mapaTurmas.get(Number(acao.idTurma))
            : undefined;

        const nomeAluno = alunoObj?.nome ?? `Aluno #${acao.idAluno}`;
        const nomeTurma =
          turmaObj?.nome ?? alunoObj?.turma ?? "Sem turma";
        const turnoAluno = turmaObj?.turno ?? alunoObj?.turno ?? "MANHA";

        const ehAtraso = acao.tipoOcorrencia === "ATRASO";
        const tipoFormatado = ehAtraso ? "Atraso" : "Saída Antecipada";

        const horaReal = (acao.horaOcorrencia ?? "").slice(0, 5) || "--:--";
        const horaPrevista = obterHorarioPrevisto(turnoAluno, ehAtraso);

        const diffMin =
          horaReal !== "--:--"
            ? calcularDiferencaMinutos(horaPrevista, horaReal)
            : null;

        const situacaoTexto =
          diffMin !== null
            ? ehAtraso
              ? `${diffMin} minutos de atraso`
              : `${diffMin} minutos de antecipação`
            : tipoFormatado;

        const detalhesObs = [acao.justificativa, acao.observacao]
          .filter((item) => item && item.trim().length > 0)
          .join(" - ");

        return {
          id: acao.id,
          data: (acao.dataOcorrencia ?? "").slice(0, 10),
          tipo: tipoFormatado,
          aluno: nomeAluno,
          turma: nomeTurma,
          previsto: horaPrevista,
          real: horaReal,
          situacao: situacaoTexto,
          observacao: detalhesObs || "Sem observação.",
        };
      });

      setLista(registrosMapeados);
    } catch (err) {
      console.error("Erro ao buscar histórico mensal:", err);
      setErro(
        err instanceof Error
          ? err.message
          : "Não foi possível carregar os registros do servidor."
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  const menu = [
    { id: 1, nome: "Alertas Pendentes", rota: "/alertasPendentes" },
    { id: 2, nome: "Anexo de atestado", rota: "/anexoAtestados" },
    { id: 3, nome: "Cadastrar Aluno", rota: "/cadastroalunos" },
    { id: 4, nome: "Histórico Semanal", rota: "/historicoSemanal" },
    { id: 5, nome: "Histórico Mensal", rota: "/historicoMensal" },
    { id: 6, nome: "Início", rota: "/paginainicio" },
  ];

  const registrosFiltrados = useMemo(() => {
    return lista.filter((registro) => {
      const partesData = registro.data.split("-");
      const indiceMes =
        partesData.length >= 2 ? Number(partesData[1]) - 1 : -1;
      const mesRegistro = meses[indiceMes] ?? "";

      const mesOk = filtroMes === "" || mesRegistro === filtroMes;
      const turmaOk = filtroTurma === "" || registro.turma === filtroTurma;

      return mesOk && turmaOk;
    });
  }, [lista, filtroMes, filtroTurma]);

  const totalAtrasos = registrosFiltrados.filter(
    (r) => r.tipo === "Atraso"
  ).length;

  const totalSaidas = registrosFiltrados.filter(
    (r) => r.tipo === "Saída Antecipada"
  ).length;

  const totalRegistros = registrosFiltrados.length;

  const dias = new Set(registrosFiltrados.map((r) => r.data)).size;

  const media = dias > 0 ? (totalRegistros / dias).toFixed(1) : "0";

  const turmas = [...new Set(lista.map((r) => r.turma))];

  const resumoTurmas = turmas.map((turma) => {
    const registros = registrosFiltrados.filter((r) => r.turma === turma);

    return {
      turma,
      atrasos: registros.filter((r) => r.tipo === "Atraso").length,
      saidas: registros.filter((r) => r.tipo === "Saída Antecipada").length,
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
              item.nome === "Histórico Mensal" ? "bg-blue-800" : ""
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

          {erro && (
            <div className="mb-6 rounded border border-red-400 bg-red-100 px-4 py-3 text-xs text-red-800">
              {erro}
            </div>
          )}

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
              <p className="text-xs text-gray-900">Atrasos e saídas</p>
            </div>

            <div className="bg-yellow-200 rounded-lg p-4 min-h-32 flex flex-col justify-between">
              <p className="text-xs text-gray-900">Média de registros por dia</p>
              <p className="text-4xl text-center text-gray-900">{media}</p>
              <p className="text-xs text-gray-900">Saídas: {totalSaidas}</p>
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
              onClick={carregarDados}
              disabled={carregando}
              className="bg-blue-800 text-white px-4 py-2 rounded text-xs hover:bg-blue-900 disabled:opacity-50"
            >
              {carregando ? "Atualizando..." : "Atualizar registros"}
            </button>
          </div>

          {/* TABELA PRINCIPAL */}
          <div className="flex flex-col xl:flex-row gap-8">
            <div
              className={`flex-1 min-w-0 overflow-x-auto border ${borda} rounded`}
            >
              <table
                className={`w-full min-w-[700px] text-xs text-left border-collapse ${textoMedio}`}
              >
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
                          {registro.data.split("-").reverse().join("/")}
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

                <table
                  className={`w-full text-xs text-left border-collapse ${textoMedio}`}
                >
                  <thead className={cabecalho}>
                    <tr>
                      <th className={`border ${borda} px-3 py-2`}>Turma</th>
                      <th className={`border ${borda} px-3 py-2`}>Atrasos</th>
                      <th className={`border ${borda} px-3 py-2`}>Saídas</th>
                    </tr>
                  </thead>

                  <tbody>
                    {resumoTurmas.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="text-center py-4">
                          Sem dados no período.
                        </td>
                      </tr>
                    ) : (
                      resumoTurmas.map((linha) => (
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
                      ))
                    )}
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
