import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

type AcaoApi = {
  id?: number;
  idAluno?: number;
  idTurma?: number;
  dataOcorrencia?: string;
  horaOcorrencia?: string;
  tipoOcorrencia?: string;
  justificativa?: string;
  observacao?: string;
};

type AlunoApi = {
  id?: number;
  idAluno?: number;
  nome?: string;
  nomeAluno?: string;
  turma?: string;
};

type TurmaApi = {
  id?: number;
  nome?: string;
  serie?: string;
};

type AlertaApi = {
  id?: number;
  idAluno?: number;
  nomeAluno?: string;
  turma?: string;
  mensagem?: string;
  limiteAtingido?: boolean;
  atrasosSemanal?: number;
  saidasSemanal?: number;
  atrasosMensal?: number;
  saidasMensal?: number;
  lido?: boolean;
};

type LinhaAlerta = {
  id: number | string;
  idAluno?: number;
  aluno: string;
  turma: string;
  tipo: string;
  quantidade: string;
  limite: string;
  status: string;
  origemApi?: boolean;
};

export function AlertasPendentes() {
  const API_ACOES = "http://localhost:8081/acoes";
  const API_ALUNOS = "http://localhost:8081/alunos";
  const API_TURMAS = "http://localhost:8081/turmas";
  const API_ALERTAS = "http://localhost:8081/alertas";

  const LIMITE_ATRASOS = 3;

  const [tema, setTema] = useState("Claro");
  const [idioma, setIdioma] = useState("Português");
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  const traducoes: Record<string, Record<string, string>> = {
    English: {
      "Alertas Pendentes": "Pending Alerts",
      "Anexo de Atestado": "Attach Certificate",
      "Cadastrar Aluno": "Register Student",
      "Histórico Mensal": "Monthly History",
      "Histórico Semanal": "Weekly History",
      "Início": "Home",
      "Perfil Secretarias": "Secretariat Profile",
      "Atenção! Alunos com atrasos ou saídas antecipadas acima do limite permitido":
        "Attention! Students with late arrivals or early departures above the allowed limit",
      "Total de alertas": "Total alerts",
      "Alunos": "Students",
      "Turma": "Class",
      "Tipo": "Type",
      "Quantidade": "Quantity",
      "Limite": "Limit",
      "Status": "Status",
      "Ações": "Actions",
      "Atraso": "Late Arrival",
      "Saída Antecipada": "Early Departure",
      "Alerta": "Alert",
      "Resolvido": "Resolved",
      "Histórico pessoal": "Personal History",
      "Adicionar linha": "Add row",
      "Atualizar": "Refresh",
      "Tema": "Theme",
      "Claro": "Light",
      "Escuro": "Dark",
      "Idioma": "Language"
    },

    Español: {
      "Alertas Pendentes": "Alertas Pendientes",
      "Anexo de Atestado": "Adjuntar Certificado",
      "Cadastrar Aluno": "Registrar Alumno",
      "Histórico Mensal": "Historial Mensual",
      "Histórico Semanal": "Historial Semanal",
      "Início": "Inicio",
      "Perfil Secretarias": "Perfil de Secretaría",
      "Atenção! Alunos com atrasos ou saídas antecipadas acima do limite permitido":
        "¡Atención! Alumnos con retrasos o salidas anticipadas por encima del límite permitido",
      "Total de alertas": "Total de alertas",
      "Alunos": "Alumnos",
      "Turma": "Clase",
      "Tipo": "Tipo",
      "Quantidade": "Cantidad",
      "Limite": "Límite",
      "Status": "Estado",
      "Ações": "Acciones",
      "Atraso": "Retraso",
      "Saída Antecipada": "Salida Anticipada",
      "Alerta": "Alerta",
      "Resolvido": "Resuelto",
      "Histórico pessoal": "Historial personal",
      "Adicionar linha": "Agregar fila",
      "Atualizar": "Actualizar",
      "Tema": "Tema",
      "Claro": "Claro",
      "Escuro": "Oscuro",
      "Idioma": "Idioma"
    }
  };

  function t(texto: string) {
    return traducoes[idioma]?.[texto] ?? texto;
  }

  const menu = [
    { id: 2, nome: "Anexo de Atestado" },
    { id: 4, nome: "Histórico Mensal" },
    { id: 5, nome: "Histórico Semanal" },
    { id: 6, nome: "Início" },
    { id: 7, nome: "Perfil Secretarias" },
    { id: 8, nome: "Login" }
  ];

  const rotas: Record<string, string> = {
    "Anexo de Atestado": "/anexoAtestados",
    "Histórico Mensal": "/historicoMensal",
    "Histórico Semanal": "/historicoSemanal",
    "Início": "/paginainicio",
    "Perfil Secretarias": "/perfilSecretarias",
    "Login": "/login",
    "Historico pessoal": "/exibicaoAluno"
  };

  const colunas = [
    { id: 1, nome: "Alunos" },
    { id: 2, nome: "Turma" },
    { id: 3, nome: "Tipo" },
    { id: 4, nome: "Quantidade" },
    { id: 5, nome: "Limite" },
    { id: 6, nome: "Status" },
    { id: 7, nome: "Ações" }
  ];

  const [alertas, setAlertas] = useState<LinhaAlerta[]>([]);

  async function carregarAlertasDoBanco() {
    setCarregando(true);
    try {
      const [resAcoes, resAlunos, resTurmas, resAlertas] = await Promise.all([
        fetch(API_ACOES).catch(() => null),
        fetch(API_ALUNOS).catch(() => null),
        fetch(API_TURMAS).catch(() => null),
        fetch(API_ALERTAS).catch(() => null)
      ]);

      const acoesData: AcaoApi[] =
        resAcoes && resAcoes.ok ? await resAcoes.json() : [];
      const alunosData: AlunoApi[] =
        resAlunos && resAlunos.ok ? await resAlunos.json() : [];
      const turmasData: TurmaApi[] =
        resTurmas && resTurmas.ok ? await resTurmas.json() : [];
      const alertasBancoData: AlertaApi[] =
        resAlertas && resAlertas.ok ? await resAlertas.json() : [];

      const listaAcoes = Array.isArray(acoesData) ? acoesData : [];
      const listaAlunos = Array.isArray(alunosData) ? alunosData : [];
      const listaTurmas = Array.isArray(turmasData) ? turmasData : [];
      const listaAlertasBanco = Array.isArray(alertasBancoData)
        ? alertasBancoData
        : [];

      const mapaAlunos = new Map<number, AlunoApi>();
      listaAlunos.forEach((aluno) => {
        const id = aluno.id ?? aluno.idAluno;
        if (id !== undefined) {
          mapaAlunos.set(Number(id), aluno);
        }
      });

      const mapaTurmas = new Map<number, string>();
      listaTurmas.forEach((turma) => {
        if (turma.id !== undefined) {
          mapaTurmas.set(
            Number(turma.id),
            turma.nome || turma.serie || ""
          );
        }
      });

      // Agrupa ocorrências de ATRASO por aluno
      const contagemAtrasosPorAluno = new Map<
        number,
        { quantidade: number; idTurma?: number }
      >();

      listaAcoes.forEach((acao) => {
        const tipoNorm = (acao.tipoOcorrencia ?? "").toUpperCase();
        if (tipoNorm === "ATRASO" && acao.idAluno !== undefined && acao.idAluno !== null) {
          const idAluno = Number(acao.idAluno);
          const atual = contagemAtrasosPorAluno.get(idAluno) ?? {
            quantidade: 0,
            idTurma: acao.idTurma
          };
          contagemAtrasosPorAluno.set(idAluno, {
            quantidade: atual.quantidade + 1,
            idTurma: acao.idTurma ?? atual.idTurma
          });
        }
      });

      const linhasGeradas: LinhaAlerta[] = [];
      const alunosJaIncluidos = new Set<number>();

      // 1. Alunos com >= 3 atrasos calculados diretamente da tabela de ações/ocorrências
      contagemAtrasosPorAluno.forEach((dados, idAluno) => {
        if (dados.quantidade >= LIMITE_ATRASOS) {
          const infoAluno = mapaAlunos.get(idAluno);
          const nomeAluno =
            infoAluno?.nome ?? infoAluno?.nomeAluno ?? `Aluno #${idAluno}`;
          const nomeTurma =
            infoAluno?.turma ??
            (dados.idTurma !== undefined ? mapaTurmas.get(Number(dados.idTurma)) : "") ??
            "-";

          // Verifica se já existe registro na tabela alertas para checar status 'lido'
          const alertaSalvo = listaAlertasBanco.find(
            (a) => Number(a.idAluno) === idAluno
          );

          linhasGeradas.push({
            id: alertaSalvo?.id ?? `acao-aluno-${idAluno}`,
            idAluno,
            aluno: nomeAluno,
            turma: nomeTurma,
            tipo: "Atraso",
            quantidade: String(dados.quantidade),
            limite: String(LIMITE_ATRASOS),
            status: alertaSalvo?.lido ? "Resolvido" : "Alerta",
            origemApi: Boolean(alertaSalvo?.id)
          });

          alunosJaIncluidos.add(idAluno);
        }
      });

      // 2. Complementa com registros da tabela 'alertas' que já tenham atingido >= 3 atrasos
      listaAlertasBanco.forEach((alerta) => {
        const idAluno = alerta.idAluno !== undefined ? Number(alerta.idAluno) : undefined;
        const qtdAtrasos = Math.max(
          alerta.atrasosMensal ?? 0,
          alerta.atrasosSemanal ?? 0
        );

        if (
          idAluno !== undefined &&
          !alunosJaIncluidos.has(idAluno) &&
          (qtdAtrasos >= LIMITE_ATRASOS || alerta.limiteAtingido)
        ) {
          const infoAluno = mapaAlunos.get(idAluno);
          linhasGeradas.push({
            id: alerta.id ?? `alerta-${idAluno}`,
            idAluno,
            aluno:
              alerta.nomeAluno ??
              infoAluno?.nome ??
              infoAluno?.nomeAluno ??
              `Aluno #${idAluno}`,
            turma: alerta.turma ?? infoAluno?.turma ?? "-",
            tipo: "Atraso",
            quantidade: String(qtdAtrasos || LIMITE_ATRASOS),
            limite: String(LIMITE_ATRASOS),
            status: alerta.lido ? "Resolvido" : "Alerta",
            origemApi: Boolean(alerta.id)
          });
          alunosJaIncluidos.add(idAluno);
        }
      });

      setAlertas(linhasGeradas);
    } catch (erro) {
      console.error("Erro ao carregar alertas:", erro);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarAlertasDoBanco();
  }, []);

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

  function atualizar(id: number | string, campoAlterado: string, valor: string) {
    setAlertas((anteriores) =>
      anteriores.map((alerta) =>
        alerta.id === id
          ? { ...alerta, [campoAlterado]: valor }
          : alerta
      )
    );
  }

  function adicionarLinha() {
    setAlertas((anteriores) => [
      ...anteriores,
      {
        id: `manual-${Date.now()}`,
        aluno: "",
        turma: "",
        tipo: "Atraso",
        quantidade: "",
        limite: String(LIMITE_ATRASOS),
        status: "Alerta"
      }
    ]);
  }

  const totalAlertas = alertas.filter(
    (alerta) => alerta.status === "Alerta"
  ).length;

  const campoTabela = `w-full ${
    escuro
      ? "bg-gray-800 text-gray-100 focus:bg-gray-700"
      : "bg-white text-gray-800 focus:bg-blue-50"
  } px-2 py-2 text-xs outline-none`;

  return (
    <main className={`flex min-h-screen ${fundo}`}>
      <div className="bg-blue-950 text-white w-44 shrink-0 flex flex-col items-center py-3 px-2">
        <button
          onClick={() => navigate(-1)}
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
            key={item.id}
            to={rotas[item.nome]}
            className={`block w-full text-left text-xs px-2 py-2 mb-6 ${
              item.nome === "Alertas Pendentes"
                ? "rounded bg-blue-800"
                : ""
            }`}
          >
            {t(item.nome)}
          </Link>
        ))}
      </div>

      <div className="flex-1 min-w-0 p-6">
        <div
          className={`${painel} border rounded-md w-full min-h-screen p-8 flex flex-col`}
        >
          <div className="flex flex-wrap justify-between items-start gap-4 mb-10">
            <div className="flex items-center gap-4">
              <span className="text-3xl" aria-hidden="true">
                🔔
              </span>

              <div>
                <h1 className={`text-2xl ${textoForte}`}>
                  {t("Alertas Pendentes")}
                </h1>

                <p className={`text-xs ${textoMedio}`}>
                  {t(
                    "Atenção! Alunos com atrasos ou saídas antecipadas acima do limite permitido"
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-3">
              <button
                type="button"
                onClick={carregarAlertasDoBanco}
                disabled={carregando}
                className="h-8 px-3 bg-blue-800 text-white rounded text-xs hover:bg-blue-900 disabled:opacity-50"
              >
                {carregando ? "..." : t("Atualizar")}
              </button>

              <label className={`text-xs ${textoMedio}`}>
                {t("Tema")}

                <select
                  value={tema}
                  onChange={(e) => setTema(e.target.value)}
                  className={`block w-28 h-8 px-2 mt-1 border rounded text-xs ${campo}`}
                >
                  <option value="Claro">{t("Claro")}</option>
                  <option value="Escuro">{t("Escuro")}</option>
                </select>
              </label>

              <label className={`text-xs ${textoMedio}`}>
                {t("Idioma")}

                <select
                  value={idioma}
                  onChange={(e) => setIdioma(e.target.value)}
                  className={`block w-28 h-8 px-2 mt-1 border rounded text-xs ${campo}`}
                >
                  <option value="Português">Português</option>
                  <option value="English">English</option>
                  <option value="Español">Español</option>
                </select>
              </label>
            </div>
          </div>

          <div className="flex justify-end mb-6">
            <div className="bg-red-100 text-red-700 rounded px-5 py-3 text-center">
              <p className="text-xs font-bold">
                {t("Total de alertas")}:
              </p>

              <p className="text-xl font-bold">
                {totalAlertas}
              </p>
            </div>
          </div>

          <div className={`overflow-x-auto border ${borda} rounded`}>
            <table className={`w-full min-w-[700px] text-xs text-left border-collapse ${textoMedio}`}>
              <thead className={cabecalho}>
                <tr>
                  {colunas.map((coluna) => (
                    <th
                      key={coluna.id}
                      className={`border ${borda} px-3 py-2 font-semibold`}
                    >
                      {t(coluna.nome)}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {alertas.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-8">
                      {carregando
                        ? "Carregando alertas..."
                        : "Nenhum aluno com 3 ou mais atrasos encontrado."}
                    </td>
                  </tr>
                ) : (
                  alertas.map((alerta) => (
                    <tr key={alerta.id}>
                      <td className={`border ${borda} p-0`}>
                        <input
                          type="text"
                          value={alerta.aluno}
                          onChange={(e) =>
                            atualizar(alerta.id, "aluno", e.target.value)
                          }
                          className={campoTabela}
                          aria-label="Aluno"
                        />
                      </td>

                      <td className={`border ${borda} p-0 w-28`}>
                        <input
                          type="text"
                          value={alerta.turma}
                          onChange={(e) =>
                            atualizar(alerta.id, "turma", e.target.value)
                          }
                          className={campoTabela}
                          aria-label="Turma"
                        />
                      </td>

                      <td className={`border ${borda} p-0 w-40`}>
                        <select
                          value={alerta.tipo}
                          onChange={(e) =>
                            atualizar(alerta.id, "tipo", e.target.value)
                          }
                          className={campoTabela}
                          aria-label="Tipo"
                        >
                          <option value=""></option>
                          <option value="Atraso">{t("Atraso")}</option>
                          <option value="Saída Antecipada">
                            {t("Saída Antecipada")}
                          </option>
                        </select>
                      </td>

                      <td className={`border ${borda} p-0 w-28`}>
                        <input
                          type="number"
                          min="0"
                          value={alerta.quantidade}
                          onChange={(e) =>
                            atualizar(alerta.id, "quantidade", e.target.value)
                          }
                          className={campoTabela}
                          aria-label="Quantidade"
                        />
                      </td>

                      <td className={`border ${borda} p-0 w-24`}>
                        <input
                          type="number"
                          min="0"
                          value={alerta.limite}
                          onChange={(e) =>
                            atualizar(alerta.id, "limite", e.target.value)
                          }
                          className={campoTabela}
                          aria-label="Limite"
                        />
                      </td>

                      <td className={`border ${borda} p-0 w-32`}>
                        <select
                          value={alerta.status}
                          onChange={(e) =>
                            atualizar(alerta.id, "status", e.target.value)
                          }
                          className={campoTabela}
                          aria-label="Status"
                        >
                          <option value=""></option>
                          <option value="Alerta">{t("Alerta")}</option>
                          <option value="Resolvido">{t("Resolvido")}</option>
                        </select>
                      </td>

                      <td className={`border ${borda} px-3 py-2 w-40 ${escuro ? "bg-gray-700" : "bg-gray-200"}`}>
                        {alerta.aluno && (
                          <Link
                            to={
                              alerta.idAluno
                                ? `${rotas["Historico pessoal"]}?idAluno=${alerta.idAluno}`
                                : rotas["Historico pessoal"]
                            }
                            className="text-xs text-blue-500 underline"
                          >
                            {t("Histórico pessoal")}
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <button
            onClick={adicionarLinha}
            className="self-start mt-4 px-4 py-2 text-xs text-white bg-blue-700 rounded hover:bg-blue-800"
          >
            + {t("Adicionar linha")}
          </button>
        </div>
      </div>
    </main>
  );
}
