import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";

type AlunoItem = {
  id?: number | string;
  idAluno?: number | string;
  nome?: string;
  nomeAluno?: string;
  turma?: string;
  turno?: string;
};

type Turma = {
  id: number;
  nome: string;
  serie: string;
  turno: string;
  ano_letivo: string | number;
};

export function SaidaAntecipadaAnexo() {
  const API = "http://localhost:8081/acoes";
  const API_ALUNOS = "http://localhost:8081/alunos";
  const API_TURMA = "http://localhost:8081/turmas";

  const hojeISO = new Date().toISOString().split("T")[0];
  const horaAtual = new Date().toTimeString().slice(0, 5);

  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [alunos, setAlunos] = useState<AlunoItem[]>([]);
  const [alunoSelecionadoId, setAlunoSelecionadoId] = useState<string | null>(null);
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);

  const [nome, setNome] = useState("");
  const [tipoOcorrencia, setTipoOcorrencia] = useState("saida");
  const [turma, setTurma] = useState("");
  const [turno, setTurno] = useState("");
  const [dataArquivo, setDataArquivo] = useState(hojeISO);
  const [horarioChegada, setHorarioChegada] = useState("");
  const [horarioSaida, setHorarioSaida] = useState(horaAtual);
  const [responsavel, setResponsavel] = useState("");
  const [motivo, setMotivo] = useState("");
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [enviando, setEnviando] = useState(false);

  const containerBuscaRef = useRef<HTMLDivElement>(null);
  const inputArquivoRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const [idioma, setIdioma] = useState<"pt" | "en" | "es">("pt");
  const [temaEscuro, setTemaEscuro] = useState(false);

  const rotas = [
    "/alertasPendentes",
    "/anexoAtestados",
    "/cadastroalunos",
    "/historicoMensal",
    "/historicoSemanal",
    "/paginainicio",
    "/registrarOcorrencia"
  ];

  function getTurmas() {
    fetch(API_TURMA)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Não foi possível consultar a lista de turmas.");
        }
        return resposta.json();
      })
      .then((dados) => {
        const listaTurmas: Turma[] = Array.isArray(dados) ? dados : (dados.content ?? []);
        setTurmas(listaTurmas);
      })
      .catch((erro) => {
        console.error("Erro ao buscar turmas:", erro);
      });
  }

  function getAlunos() {
    fetch(API_ALUNOS)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Não foi possível consultar a lista de alunos.");
        }
        return resposta.json();
      })
      .then((dados) => {
        const listaAlunos: AlunoItem[] = Array.isArray(dados) ? dados : (dados.content ?? []);
        setAlunos(listaAlunos);
      })
      .catch((erro) => {
        console.error("Erro ao buscar alunos:", erro);
      });
  }

  useEffect(() => {
    getTurmas();
    getAlunos();
  }, []);

  useEffect(() => {
    function handleClickFora(event: MouseEvent) {
      if (
        containerBuscaRef.current &&
        !containerBuscaRef.current.contains(event.target as Node)
      ) {
        setMostrarSugestoes(false);
      }
    }
    document.addEventListener("mousedown", handleClickFora);
    return () => document.removeEventListener("mousedown", handleClickFora);
  }, []);

  const alunosFiltrados = useMemo(() => {
    const termo = nome.trim().toLowerCase();
    if (!termo) return alunos;
    return alunos.filter((item) => {
      const nomeAluno = (item.nome ?? item.nomeAluno ?? "").toLowerCase();
      return nomeAluno.includes(termo);
    });
  }, [alunos, nome]);

  function selecionarAluno(aluno: AlunoItem) {
    const nomeCompleto = (aluno.nome ?? aluno.nomeAluno ?? "").trim();
    const id = aluno.id ?? aluno.idAluno;

    setNome(nomeCompleto);
    setAlunoSelecionadoId(id !== undefined && id !== null ? String(id) : null);
    setMostrarSugestoes(false);

    if (aluno.turno) {
      setTurno(aluno.turno.toUpperCase());
    }

    if (aluno.turma && turmas.length > 0) {
      const turmaEncontrada = turmas.find(
        (tItem) => tItem.nome.trim().toLowerCase() === aluno.turma!.trim().toLowerCase()
      );
      if (turmaEncontrada) {
        setTurma(String(turmaEncontrada.id));
      }
    }
  }

  function limparFormulario() {
    setNome("");
    setAlunoSelecionadoId(null);
    setMostrarSugestoes(false);
    setTipoOcorrencia("saida");
    setTurma("");
    setTurno("");
    setDataArquivo(hojeISO);
    setHorarioChegada("");
    setHorarioSaida(horaAtual);
    setResponsavel("");
    setMotivo("");
    setArquivo(null);
    if (inputArquivoRef.current) {
      inputArquivoRef.current.value = "";
    }
  }

  function limparArquivo() {
    setArquivo(null);
    if (inputArquivoRef.current) {
      inputArquivoRef.current.value = "";
    }
  }

  function resolverIdAluno(): string | null {
    if (alunoSelecionadoId) {
      return alunoSelecionadoId;
    }

    const termo = nome.trim().toLowerCase();
    const encontrado = alunos.find((item) => {
      const nomeAluno = (item.nome ?? item.nomeAluno ?? "").trim().toLowerCase();
      return nomeAluno === termo || nomeAluno.includes(termo);
    });

    const idEncontrado = encontrado?.id ?? encontrado?.idAluno;
    return idEncontrado !== undefined && idEncontrado !== null ? String(idEncontrado) : null;
  }

  function arquivoParaBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const resultado = String(reader.result || "");
        const base64Puro = resultado.includes(",") ? resultado.split(",")[1] : resultado;
        resolve(base64Puro);
      };
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!nome.trim()) {
      alert("Digite o nome do aluno.");
      return;
    }

    setEnviando(true);

    try {
      const idAlunoResolvido = resolverIdAluno();

      if (!idAlunoResolvido) {
        alert("Aluno não encontrado. Selecione um aluno da lista ou confira o cadastro.");
        setEnviando(false);
        return;
      }

      const dataFinal = (dataArquivo || hojeISO).slice(0, 10);
      const horaBruta = (
        tipoOcorrencia === "atraso"
          ? horarioChegada || horarioSaida || horaAtual
          : horarioSaida || horarioChegada || horaAtual
      ).slice(0, 5);
      const horaFinal = horaBruta.length === 5 ? `${horaBruta}:00` : horaBruta;
      const tipoFinal = tipoOcorrencia === "atraso" ? "ATRASO" : "SAIDA_ANTECIPADA";

      // Envia FormData limpo (sem chaves duplicadas) compatível com @ModelAttribute Acao ou @RequestParam
      const formData = new FormData();
      formData.append("idAluno", idAlunoResolvido);
      if (turma) {
        formData.append("idTurma", turma);
      }
      formData.append("dataOcorrencia", dataFinal);
      formData.append("horaOcorrencia", horaFinal);
      formData.append("tipoOcorrencia", tipoFinal);
      formData.append("justificativa", motivo);
      formData.append("observacao", responsavel);

      if (arquivo) {
        formData.append("arquivo", arquivo);
        formData.append("tipoDocumento", arquivo.type || "application/octet-stream");
        formData.append("descricaoDocumento", arquivo.name);
      }

      let resposta = await fetch(API, {
        method: "POST",
        body: formData,
      });

      // Fallback automático para JSON (@RequestBody Acao) caso o backend rejeite FormData (400 ou 415)
      if (resposta.status === 400 || resposta.status === 415) {
        const imagemBase64 = arquivo ? await arquivoParaBase64(arquivo) : null;

        const payloadJson = {
          idAluno: Number(idAlunoResolvido),
          idTurma: turma ? Number(turma) : null,
          dataOcorrencia: dataFinal,
          horaOcorrencia: horaFinal,
          tipoOcorrencia: tipoFinal,
          justificativa: motivo || null,
          observacao: responsavel || null,
          tipoDocumento: arquivo ? arquivo.type || "application/octet-stream" : null,
          imagemDocumento: imagemBase64,
          descricaoDocumento: arquivo ? arquivo.name : null,
        };

        resposta = await fetch(API, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payloadJson),
        });
      }

      const mensagemServidor = await resposta.text();

      if (!resposta.ok) {
        throw new Error(mensagemServidor || `Erro HTTP: ${resposta.status}`);
      }

      alert(mensagemServidor || t.registrar);
      limparFormulario();
    } catch (erro) {
      console.error("Erro ao registrar ocorrência:", erro);
      alert(erro instanceof Error ? erro.message : "Erro ao registrar ocorrência.");
    } finally {
      setEnviando(false);
    }
  }

  const textos = {
    pt: {
      voltar: "Voltar",
      menu: [
        "Alertas Pendentes",
        "Anexo de Atestado",
        "Cadastrar Aluno",
        "Histórico Mensal",
        "Histórico Semanal",
        "Início",
      ],
      titulo: "Registrar Saída Antecipada / Atraso",
      subtitulo: "Preencha os dados abaixo para registrar a ocorrência do aluno",
      aluno: "Aluno",
      tipo: "Tipo da Ocorrência",
      periodo: "Período",
      data: "Data da Ocorrência",
      turma: "Turma",
      chegada: "Horário de chegada",
      responsavel: "Responsável (Quem autorizou/ Recebeu)",
      saida: "Horário de saída",
      motivo: "Motivo / Observações",
      placeholderAluno: "Digite ou selecione o nome do aluno",
      nenhumAluno: "Nenhum aluno encontrado",
      placeholderResponsavel: "Nome do responsável",
      placeholderMotivo: "Informe o motivo da saída antecipada ou do atraso",
      selecionar: "Selecione",
      selecionarTurma: "Selecione a turma",
      saidaAntecipada: "Saída antecipada",
      atraso: "Atraso",
      manha: "Manhã",
      tarde: "Tarde",
      noite: "Noite",
      integral: "Integral",
      atestado: "Atestado",
      anexar: "Anexar Atestado",
      registrar: "Registrar Ocorrência",
      enviando: "Enviando...",
      arquivo: "Clique para selecionar um arquivo",
      limpar: "Limpar",
    },

    en: {
      voltar: "Back",
      menu: [
        "Pending Alerts",
        "Medical Certificate",
        "Register Student",
        "Monthly History",
        "Weekly History",
        "Home",
        "Register Occurrence",
      ],
      titulo: "Register Early Departure / Late Arrival",
      subtitulo: "Fill in the information below to register the student's occurrence",
      aluno: "Student",
      tipo: "Occurrence Type",
      periodo: "Period",
      data: "Occurrence Date",
      turma: "Class",
      chegada: "Arrival Time",
      responsavel: "Guardian (Who authorized / received)",
      saida: "Departure Time",
      motivo: "Reason / Notes",
      placeholderAluno: "Type or select student name",
      nenhumAluno: "No student found",
      placeholderResponsavel: "Guardian name",
      placeholderMotivo: "Enter the reason for early departure or late arrival",
      selecionar: "Select",
      selecionarTurma: "Select class",
      saidaAntecipada: "Early departure",
      atraso: "Late arrival",
      manha: "Morning",
      tarde: "Afternoon",
      noite: "Night",
      integral: "Full-time",
      atestado: "Medical Certificate",
      anexar: "Attach Certificate",
      registrar: "Register Occurrence",
      enviando: "Sending...",
      arquivo: "Click to select a file",
      limpar: "Clear",
    },

    es: {
      voltar: "Volver",
      menu: [
        "Alertas Pendientes",
        "Certificado Médico",
        "Registrar Alumno",
        "Historial Mensual",
        "Historial Semanal",
        "Inicio",
        "Registrar Ocurrencia",
      ],
      titulo: "Registrar Salida Anticipada / Retraso",
      subtitulo: "Complete los datos para registrar la incidencia del alumno",
      aluno: "Alumno",
      tipo: "Tipo de Ocurrencia",
      periodo: "Período",
      data: "Fecha de la Ocurrencia",
      turma: "Curso",
      chegada: "Hora de llegada",
      responsavel: "Responsable (Quién autorizó / recibió)",
      saida: "Hora de salida",
      motivo: "Motivo / Observaciones",
      placeholderAluno: "Escriba o seleccione el nombre del alumno",
      nenhumAluno: "Ningún alumno encontrado",
      placeholderResponsavel: "Nombre del responsable",
      placeholderMotivo: "Informe el motivo de la salida anticipada o del retraso",
      selecionar: "Seleccione",
      selecionarTurma: "Seleccione el curso",
      saidaAntecipada: "Salida anticipada",
      atraso: "Retraso",
      manha: "Mañana",
      tarde: "Tarde",
      noite: "Noche",
      integral: "Integral",
      atestado: "Certificado Médico",
      anexar: "Adjuntar Certificado",
      registrar: "Registrar Ocurrencia",
      enviando: "Enviando...",
      arquivo: "Haga clic para seleccionar un archivo",
      limpar: "Limpiar",
    },
  };

  const t = textos[idioma];

  const fundo = temaEscuro
    ? "bg-slate-900 text-white"
    : "bg-gray-100 text-gray-900";

  const cartao = temaEscuro
    ? "bg-slate-800 text-white"
    : "bg-white text-gray-900";

  const campo = temaEscuro
    ? "bg-slate-700 border-slate-600 text-white"
    : "bg-white border-gray-300 text-gray-700";

  const dropdownClasse = temaEscuro
    ? "bg-slate-700 border-slate-600 text-white"
    : "bg-white border-gray-300 text-gray-800";

  return (
    <main className={`flex min-h-screen w-full ${fundo}`}>
      {/* MENU LATERAL */}
      <aside className="bg-blue-950 text-white min-h-screen w-44 shrink-0 flex flex-col items-center py-3 px-2">
        <button
          onClick={() => navigate(-1)}
          className="self-start text-2xl mb-4 px-2"
          aria-label={t.voltar}
          title={t.voltar}
        >
          ↩
        </button>

        <img
          className="rounded-full w-24 h-24 object-cover mb-8"
          src="https://valeindependente.com.br/wp-content/uploads/2016/04/logo-oficial-sanico.jpg"
          alt="Logo"
        />

        <nav className="flex flex-col w-full gap-4">
          {t.menu.map((itemMenu, index) => (
            <Link
              key={index}
              to={rotas[index]}
              className="block w-full text-left text-xs px-2 py-2 hover:text-blue-300"
            >
              {itemMenu}
            </Link>
          ))}
        </nav>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <div className="flex-1 min-w-0 p-6 md:p-8">
        <div className={`border rounded-xl shadow-lg w-full min-h-full p-6 md:p-8 flex flex-col ${cartao}`}>
          {/* CABEÇALHO */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-300 pb-5 mb-10">
            <div>
              <h1 className="text-2xl font-semibold">{t.titulo}</h1>
              <p className="text-xs opacity-70 mt-1">{t.subtitulo}</p>
            </div>

            {/* IDIOMA E TEMA */}
            <div className="flex items-center gap-3">
              <select
                value={idioma}
                onChange={(e) => setIdioma(e.target.value as "pt" | "en" | "es")}
                className={`border rounded-md p-2 text-sm ${campo}`}
              >
                <option value="pt">Português</option>
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>

              <button
                type="button"
                onClick={() => setTemaEscuro(!temaEscuro)}
                className="rounded-md bg-blue-900 text-white px-3 py-2 text-sm hover:bg-blue-700"
                aria-label="Alternar tema"
              >
                {temaEscuro ? "☀️" : "🌙"}
              </button>
            </div>
          </div>

          {/* FORMULÁRIO */}
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6"
          >
            {/* ALUNO COM AUTOCOMPLETE */}
            <div ref={containerBuscaRef} className="relative">
              <label className="block text-xs mb-2">{t.aluno}</label>
              <input
                type="text"
                value={nome}
                autoComplete="off"
                onFocus={() => setMostrarSugestoes(true)}
                onChange={(e) => {
                  setNome(e.target.value);
                  setAlunoSelecionadoId(null);
                  setMostrarSugestoes(true);
                }}
                placeholder={t.placeholderAluno}
                className={`w-full h-10 px-3 border rounded text-sm ${campo}`}
              />

              {mostrarSugestoes && (
                <ul
                  className={`absolute z-20 left-0 right-0 mt-1 max-h-56 overflow-y-auto border rounded-md shadow-lg text-sm ${dropdownClasse}`}
                >
                  {alunosFiltrados.length > 0 ? (
                    alunosFiltrados.map((item, idx) => {
                      const nomeExibicao = item.nome ?? item.nomeAluno ?? "";
                      const chave = item.id ?? item.idAluno ?? idx;
                      return (
                        <li
                          key={chave}
                          onMouseDown={() => selecionarAluno(item)}
                          className="px-3 py-2 cursor-pointer hover:bg-blue-900 hover:text-white flex items-center justify-between gap-2"
                        >
                          <span className="truncate">{nomeExibicao}</span>
                          {item.turma && (
                            <span className="text-xs opacity-70 shrink-0">
                              {item.turma}
                            </span>
                          )}
                        </li>
                      );
                    })
                  ) : (
                    <li className="px-3 py-2 text-xs opacity-70">
                      {t.nenhumAluno}
                    </li>
                  )}
                </ul>
              )}
            </div>

            {/* TIPO DA OCORRÊNCIA */}
            <div>
              <label className="block text-xs mb-2">{t.tipo}</label>
              <select
                value={tipoOcorrencia}
                onChange={(e) => setTipoOcorrencia(e.target.value)}
                className={`w-full h-10 px-3 border rounded text-sm ${campo}`}
              >
                <option value="">{t.selecionar}</option>
                <option value="saida">{t.saidaAntecipada}</option>
                <option value="atraso">{t.atraso}</option>
              </select>
            </div>

            {/* PERÍODO */}
            <div>
              <label className="block text-xs mb-2">{t.periodo}</label>
              <select
                value={turno}
                onChange={(e) => setTurno(e.target.value)}
                className={`w-full h-10 px-3 border rounded text-sm ${campo}`}
              >
                <option value="">{t.selecionar}</option>
                <option value="MANHA">{t.manha}</option>
                <option value="TARDE">{t.tarde}</option>
                <option value="NOITE">{t.noite}</option>
                <option value="INTEGRAL">{t.integral}</option>
              </select>
            </div>

            {/* DATA */}
            <div>
              <label className="block text-xs mb-2">{t.data}</label>
              <input
                type="date"
                value={dataArquivo}
                onChange={(e) => setDataArquivo(e.target.value)}
                className={`w-full h-10 px-3 border rounded text-sm ${campo}`}
              />
            </div>

            {/* TURMA */}
            <div>
              <label className="block text-xs mb-2">{t.turma}</label>
              <select
                value={turma}
                onChange={(e) => setTurma(e.target.value)}
                className={`w-full h-10 px-3 border rounded text-sm ${campo}`}
              >
                <option value="">{t.selecionarTurma}</option>
                {turmas.map((turmaItem) => (
                  <option key={turmaItem.id} value={turmaItem.id}>
                    {turmaItem.nome}
                  </option>
                ))}
              </select>
            </div>

            {/* HORÁRIO DE CHEGADA */}
            <div>
              <label className="block text-xs mb-2">{t.chegada}</label>
              <input
                type="time"
                value={horarioChegada}
                onChange={(e) => setHorarioChegada(e.target.value)}
                className={`w-full h-10 px-3 border rounded text-sm ${campo}`}
              />
            </div>

            {/* RESPONSÁVEL */}
            <div>
              <label className="block text-xs mb-2">{t.responsavel}</label>
              <input
                type="text"
                value={responsavel}
                onChange={(e) => setResponsavel(e.target.value)}
                placeholder={t.placeholderResponsavel}
                className={`w-full h-10 px-3 border rounded text-sm ${campo}`}
              />
            </div>

            {/* HORÁRIO DE SAÍDA */}
            <div>
              <label className="block text-xs mb-2">{t.saida}</label>
              <input
                type="time"
                value={horarioSaida}
                onChange={(e) => setHorarioSaida(e.target.value)}
                className={`w-full h-10 px-3 border rounded text-sm ${campo}`}
              />
            </div>

            {/* MOTIVO */}
            <div className="md:col-span-2">
              <label className="block text-xs mb-2">{t.motivo}</label>
              <textarea
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                placeholder={t.placeholderMotivo}
                className={`w-full h-24 p-3 border rounded text-sm resize-none ${campo}`}
              />
            </div>

            {/* ATESTADO */}
            <div className="md:col-span-2">
              <label className="block text-xs mb-3">{t.atestado}</label>

              <label
                className={`flex flex-col items-center justify-center w-72 h-48 max-w-full border-2 border-dashed rounded-lg cursor-pointer transition hover:border-blue-500 ${
                  temaEscuro
                    ? "bg-slate-700 border-slate-500"
                    : "bg-gray-100 border-gray-300"
                }`}
              >
                <svg
                  className="w-16 h-16 opacity-50"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <circle cx="17" cy="7" r="2.5" />
                  <path d="M2 20l7-11 5 8 3-4 5 7z" />
                </svg>

                <span className="text-xs mt-3 text-center px-2">
                  {arquivo ? arquivo.name : t.arquivo}
                </span>

                <input
                  ref={inputArquivoRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(e) => setArquivo(e.target.files?.[0] || null)}
                />
              </label>

              {arquivo && (
                <button
                  type="button"
                  onClick={limparArquivo}
                  className="text-red-500 text-xs mt-2 hover:underline"
                >
                  {t.limpar}
                </button>
              )}
            </div>

            {/* BOTÕES */}
            <div className="md:col-span-2 flex flex-wrap justify-end gap-4 mt-6">
              <button
                type="button"
                onClick={limparFormulario}
                className="bg-gray-300 text-gray-800 text-xs font-medium py-3 px-6 rounded-md hover:bg-gray-400"
              >
                {t.limpar}
              </button>

              <button
                type="button"
                onClick={() => inputArquivoRef.current?.click()}
                className="bg-blue-950 text-white text-xs font-medium py-3 px-6 rounded-md hover:bg-blue-800"
              >
                {t.anexar}
              </button>

              <button
                type="submit"
                disabled={enviando}
                className="bg-blue-950 text-white text-xs font-medium py-3 px-6 rounded-md hover:bg-blue-800 disabled:opacity-50"
              >
                {enviando ? t.enviando : t.registrar}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
