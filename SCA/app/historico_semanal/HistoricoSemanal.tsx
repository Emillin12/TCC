import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

type AcaoApi = {
  id: number;
  idAluno: number;
  idTurma?: number | null;
  dataOcorrencia: string; // "YYYY-MM-DD"
  horaOcorrencia: string; // "HH:mm:ss" ou "HH:mm"
  tipoOcorrencia: string; // "ATRASO" | "SAIDA_ANTECIPADA"
  justificativa?: string | null;
  observacao?: string | null;
  tipoDocumento?: string | null;
  descricaoDocumento?: string | null;
};

type AlunoApi = {
  id: number;
  nome: string;
  turma?: string | null;
};

type TurmaApi = {
  id: number;
  nome: string;
};

type AlertaApi = {
  id: number;
  lido?: boolean;
};

type RegistroHistorico = {
  id: number;
  data: string; // "DD/MM/YYYY"
  dataISO: string; // "YYYY-MM-DD"
  tipo: string; // "Atraso" | "Saída Antecipada"
  aluno: string;
  turma: string;
  horarioChegada: string;
  horarioSaida: string;
  responsavel: string;
  observacao: string;
};

export function HistoricoSemanal() {
  const API_ACOES = "http://localhost:8081/acoes";
  const API_ALUNOS = "http://localhost:8081/alunos";
  const API_TURMAS = "http://localhost:8081/turmas";
  const API_ALERTAS = "http://localhost:8081/alertas";

  const [tema, setTema] = useState("Claro");
  const [idioma, setIdioma] = useState("Português");
  const navegar = useNavigate();

  const traducoes: Record<string, Record<string, string>> = {
    English: {
      "Alertas Pendentes": "Pending Alerts",
      "Anexo atestado": "Attach Certificate",
      "Cadastrar Aluno": "Register Student",
      "Histórico Mensal": "Monthly History",
      "Perfil Secretarias": "Secretaries Profile",
      "Histórico Semanal": "Weekly History",
      "inicio": "Home",
      "Login": "Login",
      "Alunos cadastrados": "Registered Students",
      "Atrasos hoje": "Late Arrivals Today",
      "Saídas antecipadas": "Early Departures",
      "Alertas pendentes": "Pending Alerts",
      "Acompanhe o histórico de atrasos e saídas antecipadas durante a semana.": "Track late arrivals and early departures during the week.",
      "Período": "Period",
      "Tipo de registro": "Record Type",
      "Turma": "Class",
      "Alunos": "Students",
      "Pesquisar aluno": "Search student",
      "Todos": "All",
      "Todas": "All",
      "Saída Antecipada": "Early Departure",
      "Atraso": "Late Arrival",
      "Registros": "Records",
      "data": "Date",
      "tipo": "Type",
      "Aluno": "Student",
      "turma": "Class",
      "Horário de chegada": "Arrival Time",
      "horário de saida": "Departure Time",
      "responsavel pelo registro": "Record Responsible",
      "observação": "Observation",
      "Tema": "Theme",
      "Claro": "Light",
      "Escuro": "Dark",
      "Idioma": "Language",
      "Carregando registros...": "Loading records...",
      "Nenhum registro encontrado.": "No records found."
    },
    Español: {
      "Alertas Pendentes": "Alertas Pendientes",
      "Anexo atestado": "Adjuntar Certificado",
      "Cadastrar Aluno": "Registrar Alumno",
      "Histórico Mensal": "Historial Mensual",
      "Perfil Secretarias": "Perfil de Secretarías",
      "Histórico Semanal": "Historial Semanal",
      "inicio": "Inicio",
      "Login": "Iniciar sesión",
      "Alunos cadastrados": "Alumnos Registrados",
      "Atrasos hoje": "Retrasos de Hoy",
      "Saídas antecipadas": "Salidas Anticipadas",
      "Alertas pendentes": "Alertas Pendientes",
      "Acompanhe o histórico de atrasos e saídas antecipadas durante a semana.": "Siga el historial de retrasos y salidas anticipadas durante la semana.",
      "Período": "Período",
      "Tipo de registro": "Tipo de Registro",
      "Turma": "Clase",
      "Alunos": "Alumnos",
      "Pesquisar aluno": "Buscar alumno",
      "Todos": "Todos",
      "Todas": "Todas",
      "Saída Antecipada": "Salida Anticipada",
      "Atraso": "Retraso",
      "Registros": "Registros",
      "data": "Fecha",
      "tipo": "Tipo",
      "Aluno": "Alumno",
      "turma": "Clase",
      "Horário de chegada": "Hora de Llegada",
      "horário de saida": "Hora de Salida",
      "responsavel pelo registro": "Responsable del Registro",
      "observação": "Observación",
      "Tema": "Tema",
      "Claro": "Claro",
      "Escuro": "Oscuro",
      "Idioma": "Idioma",
      "Carregando registros...": "Cargando registros...",
      "Nenhum registro encontrado.": "No se encontraron registros."
    }
  };

  function t(texto: string) {
    return traducoes[idioma]?.[texto] ?? texto;
  }

  const escuro = tema === "Escuro";

  const fundo = escuro ? "bg-gray-900" : "bg-gray-100";
  const painel = escuro
    ? "bg-gray-800 border-gray-700"
    : "bg-white border-gray-300";
  const textoForte = escuro ? "text-gray-100" : "text-gray-900";
  const textoMedio = escuro ? "text-gray-300" : "text-gray-700";
  const campo = escuro
    ? "bg-gray-700 border-gray-600 text-gray-100"
    : "bg-white border-gray-300 text-gray-700";
  const cabecalho = escuro
    ? "bg-gray-700 text-gray-200"
    : "bg-gray-100 text-gray-700";
  const borda = escuro ? "border-gray-600" : "border-gray-300";

  const menu = [
    { id: 1, nome: "Alertas Pendentes" },
    { id: 2, nome: "Anexo atestado" },
    { id: 3, nome: "Cadastrar Aluno" },
    { id: 4, nome: "Histórico Mensal" },
    { id: 5, nome: "Perfil Secretarias" },
    { id: 6, nome: "inicio" },
    { id: 7, nome: "Login" }
  ];

  const rotas: Record<string, string> = {
    "Alertas Pendentes": "/alertasPendentes",
    "Anexo atestado": "/anexoAtestados",
    "Cadastrar Aluno": "/cadastroalunos",
    "Histórico Mensal": "/historicoMensal",
    "Perfil Secretarias": "/perfilSecretarias",
    "inicio": "/paginainicio",
    "Login": "/login"
  };

  const tabelas = [
    { id: 1, nome: "data" },
    { id: 2, nome: "tipo" },
    { id: 3, nome: "Aluno" },
    { id: 4, nome: "turma" },
    { id: 5, nome: "Horário de chegada" },
    { id: 6, nome: "horário de saida" },
    { id: 7, nome: "responsavel pelo registro" },
    { id: 8, nome: "observação" },
  ];

  const [registros, setRegistros] = useState<RegistroHistorico[]>([]);
  const [totalAlunosCadastrados, setTotalAlunosCadastrados] = useState<number>(0);
  const [totalAlertasPendentes, setTotalAlertasPendentes] = useState<number>(0);
  const [listaTurmasBanco, setListaTurmasBanco] = useState<string[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [erroCarga, setErroCarga] = useState<string>("");

  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroTurma, setFiltroTurma] = useState("");
  const [pesquisaAluno, setPesquisaAluno] = useState("");
  const [filtroData, setFiltroData] = useState("");

  function formatarDataBR(dataISO?: string): string {
    if (!dataISO) return "-";
    const apenasData = dataISO.slice(0, 10);
    const partes = apenasData.split("-");
    if (partes.length !== 3) return dataISO;
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }

  function formatarHora(hora?: string): string {
    if (!hora) return "-";
    return hora.slice(0, 5);
  }

  function normalizarTipo(tipoApi?: string): string {
    if (!tipoApi) return "-";
    const upper = tipoApi.toUpperCase();
    if (upper === "ATRASO") return "Atraso";
    if (upper === "SAIDA_ANTECIPADA") return "Saída Antecipada";
    return tipoApi;
  }

  async function carregarDados() {
    setCarregando(true);
    setErroCarga("");

    try {
      const [respAcoes, respAlunos, respTurmas, respAlertas] = await Promise.all([
        fetch(API_ACOES),
        fetch(API_ALUNOS).catch(() => null),
        fetch(API_TURMAS).catch(() => null),
        fetch(API_ALERTAS).catch(() => null),
      ]);

      if (!respAcoes.ok) {
        throw new Error(`Erro ao carregar ocorrências (HTTP ${respAcoes.status})`);
      }

      const dadosAcoes = await respAcoes.json();
      const listaAcoes: AcaoApi[] = Array.isArray(dadosAcoes)
        ? dadosAcoes
        : (dadosAcoes.content ?? []);

      let listaAlunos: AlunoApi[] = [];
      if (respAlunos && respAlunos.ok) {
        const dadosAlunos = await respAlunos.json();
        listaAlunos = Array.isArray(dadosAlunos)
          ? dadosAlunos
          : (dadosAlunos.content ?? []);
      }

      let listaTurmas: TurmaApi[] = [];
      if (respTurmas && respTurmas.ok) {
        const dadosTurmas = await respTurmas.json();
        listaTurmas = Array.isArray(dadosTurmas)
          ? dadosTurmas
          : (dadosTurmas.content ?? []);
      }

      let listaAlertas: AlertaApi[] = [];
      if (respAlertas && respAlertas.ok) {
        const dadosAlertas = await respAlertas.json();
        listaAlertas = Array.isArray(dadosAlertas)
          ? dadosAlertas
          : (dadosAlertas.content ?? []);
      }

      const mapaAlunos = new Map<number, AlunoApi>();
      listaAlunos.forEach((aluno) => {
        if (aluno.id !== undefined && aluno.id !== null) {
          mapaAlunos.set(Number(aluno.id), aluno);
        }
      });

      const mapaTurmas = new Map<number, string>();
      listaTurmas.forEach((turma) => {
        if (turma.id !== undefined && turma.id !== null) {
          mapaTurmas.set(Number(turma.id), turma.nome);
        }
      });

      const registrosMapeados: RegistroHistorico[] = listaAcoes.map((acao) => {
        const alunoObj = mapaAlunos.get(Number(acao.idAluno));
        const nomeAluno = alunoObj?.nome ?? `Aluno #${acao.idAluno}`;

        const nomeTurma =
          (acao.idTurma ? mapaTurmas.get(Number(acao.idTurma)) : null) ??
          alunoObj?.turma ??
          "-";

        const tipoNormalizado = normalizarTipo(acao.tipoOcorrencia);
        const horaFormatada = formatarHora(acao.horaOcorrencia);
        const dataISO = acao.dataOcorrencia ? acao.dataOcorrencia.slice(0, 10) : "";

        return {
          id: acao.id,
          data: formatarDataBR(acao.dataOcorrencia),
          dataISO,
          tipo: tipoNormalizado,
          aluno: nomeAluno,
          turma: nomeTurma,
          horarioChegada: tipoNormalizado === "Atraso" ? horaFormatada : "-",
          horarioSaida: tipoNormalizado === "Saída Antecipada" ? horaFormatada : "-",
          responsavel: acao.observacao || "Secretaria",
          observacao: acao.justificativa || "-",
        };
      });

      setRegistros(registrosMapeados);
      setTotalAlunosCadastrados(listaAlunos.length);

      const pendentes = listaAlertas.filter((a) => !a.lido).length;
      setTotalAlertasPendentes(pendentes);

      const nomesTurmas = listaTurmas.length > 0
        ? listaTurmas.map((tm) => tm.nome)
        : [...new Set(registrosMapeados.map((r) => r.turma).filter((tm) => tm !== "-"))];

      setListaTurmasBanco(nomesTurmas);
    } catch (erro) {
      console.error("Erro ao buscar histórico semanal:", erro);
      setErroCarga(
        erro instanceof Error ? erro.message : "Erro ao carregar dados do servidor."
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function editarRegistro(
    idRegistro: number,
    campoEditado: keyof RegistroHistorico,
    valor: string
  ) {
    setRegistros((anterior) =>
      anterior.map((reg) =>
        reg.id === idRegistro ? { ...reg, [campoEditado]: valor } : reg
      )
    );
  }

  const hojeISO = new Date().toISOString().slice(0, 10);

  const registrosFiltrados = registros.filter((registro) => {
    const tipoOk =
      filtroTipo === "" || registro.tipo === filtroTipo;

    const turmaOk =
      filtroTurma === "" || registro.turma === filtroTurma;

    const alunoOk =
      registro.aluno.toLowerCase().includes(pesquisaAluno.toLowerCase());

    const dataOk =
      filtroData === "" || registro.dataISO === filtroData;

    return tipoOk && turmaOk && alunoOk && dataOk;
  });

  const totalAtrasosHoje = registros.filter(
    (r) => r.tipo === "Atraso" && r.dataISO === hojeISO
  ).length;

  const totalSaidas = registros.filter(
    (r) => r.tipo === "Saída Antecipada"
  ).length;

  const turmasUnicas =
    listaTurmasBanco.length > 0
      ? listaTurmasBanco
      : [...new Set(registros.map((r) => r.turma).filter((tm) => tm !== "-"))];

  return (
    <main className={`flex min-h-screen ${fundo}`}>

      {/* MENU LATERAL */}
      <div className="bg-blue-950 text-white w-44 shrink-0 flex flex-col items-center py-3 px-2">

        <button
          onClick={() => navegar(-1)}
          className="self-start text-2xl mb-4"
          aria-label={t("Voltar")}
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
            to={rotas[item.nome]}
            key={item.id}
            className={`block w-full text-left text-xs px-2 py-2 mb-6 ${
              item.nome === "Histórico Semanal"
                ? "rounded bg-blue-800"
                : ""
            }`}
          >
            {t(item.nome)}
          </Link>
        ))}
      </div>

      {/* CONTEÚDO */}
      <div className="flex-1 min-w-0 p-6">
        <div className={`${painel} border rounded-md w-full min-h-screen p-8 flex flex-col`}>

          {/* TEMA E IDIOMA */}
          <div className="flex justify-end gap-4 mb-6">

            <div>
              <label className={`text-xs ${textoMedio}`}>
                {t("Tema")}
              </label>
              <select
                value={tema}
                onChange={(e) => setTema(e.target.value)}
                className={`${campo} border rounded p-2 text-xs ml-2`}
              >
                <option value="Claro">{t("Claro")}</option>
                <option value="Escuro">{t("Escuro")}</option>
              </select>
            </div>

            <div>
              <label className={`text-xs ${textoMedio}`}>
                {t("Idioma")}
              </label>
              <select
                value={idioma}
                onChange={(e) => setIdioma(e.target.value)}
                className={`${campo} border rounded p-2 text-xs ml-2`}
              >
                <option value="Português">Português</option>
                <option value="English">English</option>
                <option value="Español">Español</option>
              </select>
            </div>

          </div>

          {/* CABEÇALHO */}
          <div className="mb-10">
            <h1 className={`text-2xl ${textoForte}`}>
              📘 {t("Histórico Semanal")}
            </h1>

            <p className={`text-xs ${textoMedio}`}>
              {t("Acompanhe o histórico de atrasos e saídas antecipadas durante a semana.")}
            </p>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mb-8">

            <div className="bg-green-600 text-white rounded-lg p-3">
              <p className="text-xs font-bold">{t("Alunos cadastrados")}</p>
              <p className="text-3xl font-bold text-center mt-3">
                {totalAlunosCadastrados}
              </p>
            </div>

            <div className="bg-yellow-500 text-white rounded-lg p-3">
              <p className="text-xs font-bold">{t("Atrasos hoje")}</p>
              <p className="text-3xl font-bold text-center mt-3">
                {totalAtrasosHoje}
              </p>
            </div>

            <div className="bg-blue-500 text-white rounded-lg p-3">
              <p className="text-xs font-bold">{t("Saídas antecipadas")}</p>
              <p className="text-3xl font-bold text-center mt-3">
                {totalSaidas}
              </p>
            </div>

            <div className="bg-red-500 text-white rounded-lg p-3">
              <p className="text-xs font-bold">{t("Alertas pendentes")}</p>
              <p className="text-3xl font-bold text-center mt-3">
                {totalAlertasPendentes}
              </p>
            </div>

          </div>

          {/* FILTROS */}
          <div className="flex flex-wrap gap-6 mb-8">

            <div>
              <p className={`text-xs ${textoMedio} mb-2`}>
                {t("Período")}
              </p>
              <input
                type="date"
                value={filtroData}
                onChange={(e) => setFiltroData(e.target.value)}
                className={`w-full h-9 px-2 border ${borda} rounded ${campo} text-xs`}
              />
            </div>

            <div>
              <p className={`text-xs ${textoMedio} mb-2`}>
                {t("Tipo de registro")}
              </p>
              <select
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
                className={`w-full h-9 px-2 border ${borda} rounded ${campo} text-xs`}
              >
                <option value="">{t("Todos")}</option>
                <option value="Saída Antecipada">{t("Saída Antecipada")}</option>
                <option value="Atraso">{t("Atraso")}</option>
              </select>
            </div>

            <div>
              <p className={`text-xs ${textoMedio} mb-2`}>
                {t("Turma")}
              </p>
              <select
                value={filtroTurma}
                onChange={(e) => setFiltroTurma(e.target.value)}
                className={`w-full h-9 px-2 border ${borda} rounded ${campo} text-xs`}
              >
                <option value="">{t("Todas")}</option>
                {turmasUnicas.map((turma) => (
                  <option key={turma} value={turma}>
                    {turma}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className={`text-xs ${textoMedio} mb-2`}>
                {t("Alunos")}
              </p>
              <input
                type="text"
                value={pesquisaAluno}
                onChange={(e) => setPesquisaAluno(e.target.value)}
                placeholder={t("Pesquisar aluno")}
                className={`w-full h-9 px-2 border ${borda} rounded ${campo} text-xs`}
              />
            </div>

          </div>

          {/* ERRO DE CARGA */}
          {erroCarga && (
            <div className="mb-4 p-3 rounded bg-red-100 border border-red-400 text-red-800 text-xs flex items-center justify-between">
              <span>{erroCarga}</span>
              <button
                type="button"
                onClick={carregarDados}
                className="underline font-semibold ml-4"
              >
                Tentar novamente
              </button>
            </div>
          )}

          {/* TABELA */}
          <div>
            <h2 className={`text-lg ${textoForte} mb-3`}>
              {t("Registros")}
            </h2>

            <div className={`overflow-x-auto border ${borda} rounded`}>
              <table className="w-full min-w-[900px] text-xs text-left border-collapse">

                <thead className={cabecalho}>
                  <tr>
                    {tabelas.map((tabela) => (
                      <th
                        key={tabela.id}
                        className={`border ${borda} px-3 py-2 font-semibold capitalize`}
                      >
                        {t(tabela.nome)}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className={textoForte}>
                  {carregando ? (
                    <tr>
                      <td colSpan={8} className="text-center py-8">
                        {t("Carregando registros...")}
                      </td>
                    </tr>
                  ) : registrosFiltrados.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-8">
                        {t("Nenhum registro encontrado.")}
                      </td>
                    </tr>
                  ) : (
                    registrosFiltrados.map((reg) => (
                      <tr key={reg.id}>
                        <td
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            editarRegistro(reg.id, "data", e.currentTarget.textContent ?? "")
                          }
                          className={`border ${borda} p-2 min-w-[100px] ${
                            escuro ? "focus:bg-gray-600" : "focus:bg-yellow-50"
                          }`}
                        >
                          {reg.data}
                        </td>
                        <td
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            editarRegistro(reg.id, "tipo", e.currentTarget.textContent ?? "")
                          }
                          className={`border ${borda} p-2 min-w-[100px] ${
                            escuro ? "focus:bg-gray-600" : "focus:bg-yellow-50"
                          }`}
                        >
                          {reg.tipo}
                        </td>
                        <td
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            editarRegistro(reg.id, "aluno", e.currentTarget.textContent ?? "")
                          }
                          className={`border ${borda} p-2 min-w-[100px] ${
                            escuro ? "focus:bg-gray-600" : "focus:bg-yellow-50"
                          }`}
                        >
                          {reg.aluno}
                        </td>
                        <td
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            editarRegistro(reg.id, "turma", e.currentTarget.textContent ?? "")
                          }
                          className={`border ${borda} p-2 min-w-[100px] ${
                            escuro ? "focus:bg-gray-600" : "focus:bg-yellow-50"
                          }`}
                        >
                          {reg.turma}
                        </td>
                        <td
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            editarRegistro(reg.id, "horarioChegada", e.currentTarget.textContent ?? "")
                          }
                          className={`border ${borda} p-2 min-w-[100px] ${
                            escuro ? "focus:bg-gray-600" : "focus:bg-yellow-50"
                          }`}
                        >
                          {reg.horarioChegada}
                        </td>
                        <td
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            editarRegistro(reg.id, "horarioSaida", e.currentTarget.textContent ?? "")
                          }
                          className={`border ${borda} p-2 min-w-[100px] ${
                            escuro ? "focus:bg-gray-600" : "focus:bg-yellow-50"
                          }`}
                        >
                          {reg.horarioSaida}
                        </td>
                        <td
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            editarRegistro(reg.id, "responsavel", e.currentTarget.textContent ?? "")
                          }
                          className={`border ${borda} p-2 min-w-[100px] ${
                            escuro ? "focus:bg-gray-600" : "focus:bg-yellow-50"
                          }`}
                        >
                          {reg.responsavel}
                        </td>
                        <td
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            editarRegistro(reg.id, "observacao", e.currentTarget.textContent ?? "")
                          }
                          className={`border ${borda} p-2 min-w-[100px] ${
                            escuro ? "focus:bg-gray-600" : "focus:bg-yellow-50"
                          }`}
                        >
                          {reg.observacao}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
