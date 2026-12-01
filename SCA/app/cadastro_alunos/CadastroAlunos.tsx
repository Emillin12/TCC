<<<<<<< HEAD

import { useState, type FormEvent } from "react";
=======
import { useState } from "react";
>>>>>>> e7be28116151913765ffe2b9b8b0fa296094eab3
import { Link, useNavigate } from "react-router";

export function CadastroAlunos() {
  const [idioma, setIdioma] = useState<"pt" | "en" | "es">("pt");
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const navegar = useNavigate();


  const API = "http://localhost:8081/alunos";
  type Aluno = { nome: string; cpf: string; dataNascimento: string; turma: string; turno: string; genero: string; raca: string; nacionalidade: string; nomeResponsavel: string; telefoneResponsavel: string; email: string; endereco: string };

  // ESTADOS DOS CAMPOS
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [turma, setTurma] = useState("");
  const [turno, setTurno] = useState("");
  const [genero, setGenero] = useState("");
  const [raca, setRaca] = useState("");
  const [nacionalidade, setNacionalidade] = useState("");
  const [nome_responsavel, setNomeResponsavel] = useState("");
  const [telefone_responsavel, setTelefoneResponsavel] = useState("");
  const [email, setEmail] = useState("");
  const [endereco, setEndereco] = useState("");


  const rotas = [
    "/alertasPendentes",
    "/anexoAtestados",
    "/historicoMensal",
    "/historicoSemanal",
    "/paginainicio",
    "/exibicaoAluno",
    "/login"
  ];


  // LIMPAR FORMULÁRIO
  function limparFormulario() {
    setNome("");
    setCpf("");
    setDataNascimento("");
    setTurma("");
    setTurno("");
    setGenero("");
    setRaca("");
    setNacionalidade("");
    setNomeResponsavel("");
    setTelefoneResponsavel("");
    setEmail("");
    setEndereco("");
  }

 

async function adicionar(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (
    !nome.trim() ||
    !cpf.trim() ||
    !turno ||
    !nome_responsavel.trim()
  ) {
    alert("Preencha os campos obrigatórios.");
    return;
  }

  const aluno = {
    nome: nome.trim(),
    cpf: cpf.trim(),
    dataNascimento: dataNascimento || null,
    turma: turma,
    turno: turno,
    genero: genero,
    raca: raca,
    nacionalidade: nacionalidade,
    nomeResponsavel: nome_responsavel.trim(),
    cpfResponsavel: "",
    telefoneResponsavel: telefone_responsavel.trim(),
    emailResponsavel: email.trim(),
    endereco: endereco.trim()
  };

  try {
    setCarregando(true);

    const resposta = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(aluno)
    });

    const resultado = await resposta.text();

    if (!resposta.ok) {
      console.error("Erro do backend:", resultado);
      alert(`Erro ${resposta.status}: ${resultado}`);
      return;
    }

    alert(resultado || "Aluno cadastrado com sucesso!");
    limparFormulario();

  } catch (erro) {
    console.error("Erro na conexão:", erro);
    alert("Não foi possível conectar ao servidor.");

  } finally {
    setCarregando(false);
  }
}





// TRADUÇÕES
const textos = {
  pt: {
    voltar: "Voltar",
    menu: [
      "Alertas Pendentes",
      "Anexo de Atestado",
      "Histórico Mensal",
      "Histórico Semanal",
      "Início",
      "Exibição de Aluno",
      "Login"
    ],
    titulo: "Cadastro de Aluno",
    subtitulo: "Preencha os dados abaixo para cadastrar um novo aluno",
    nome: "Nome Completo",
    nascimento: "Data de Nascimento",
    cpf: "CPF",
    turma: "Turma",
    turno: "Turno",
    genero: "Gênero",
    raca: "Raça/Cor",
    nacionalidade: "Nacionalidade",
    email: "E-mail",
    endereco: "Endereço",
    nome_responsavel: "Nome do Responsável",
    telefone: "Telefone do Responsável",
    selecionar: "Selecione",
    limpar: "Limpar",
    cadastrar: "Cadastrar",
    anos: [
      "1° ano", "2° ano", "3° ano",
      "1° ano técnico", "2° ano técnico", "3° ano técnico",
      "6° ano", "7° ano", "8° ano", "9° ano"
    ]
  },

  en: {
    voltar: "Back",
    menu: [
      "Pending Alerts",
      "Medical Certificate",
      "Monthly History",
      "Weekly History",
      "Home",
      "Student List",
      "Login"
    ],
    titulo: "Student Registration",
    subtitulo: "Fill in the information below to register a new student",
    nome: "Full Name",
    nascimento: "Date of Birth",
    cpf: "ID Number",
    turma: "Class",
    turno: "Shift",
    genero: "Gender",
    raca: "Race/Color",
    nacionalidade: "Nationality",
    email: "Email",
    endereco: "Address",
    nome_responsavel: "Guardian",
    telefone: "Guardian's Phone",
    selecionar: "Select",
    limpar: "Clear",
    cadastrar: "Register",
    anos: [
      "1st grade", "2nd grade", "3rd grade",
      "1st technical year", "2nd technical year", "3rd technical year",
      "6th grade", "7th grade", "8th grade", "9th grade"
    ]
  },

  es: {
    voltar: "Volver",
    menu: [
      "Alertas Pendientes",
      "Certificado Médico",
      "Historial Mensual",
      "Historial Semanal",
      "Inicio",
      "Lista de Alumnos",
      "Iniciar sesión"
    ],
    titulo: "Registro del Alumno",
    subtitulo: "Complete los datos para registrar un nuevo alumno",
    nome: "Nombre Completo",
    nascimento: "Fecha de Nacimiento",
    cpf: "Documento",
    turma: "Curso",
    turno: "Turno",
    genero: "Género",
    raca: "Raza/Color",
    nacionalidade: "Nacionalidad",
    email: "Correo electrónico",
    endereco: "Dirección",
    nome_responsavel: "Nombre del Responsable",
    telefone: "Teléfono del Responsable",
    selecionar: "Seleccione",
    limpar: "Limpiar",
    cadastrar: "Registrar",
    anos: [
      "1° año", "2° año", "3° año",
      "1° año técnico", "2° año técnico", "3° año técnico",
      "6° año", "7° año", "8° año", "9° año"
    ]
  }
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
  : "bg-white border-gray-300 text-gray-900";


const opcoesTurno = [
  {
    valor: "MANHA",
    texto: idioma === "en" ? "Morning" : idioma === "es" ? "Mañana" : "Manhã"
  },
  {
    valor: "TARDE",
    texto: idioma === "en" ? "Afternoon" : idioma === "es" ? "Tarde" : "Tarde"
  },
  {
    valor: "NOITE",
    texto: idioma === "en" ? "Night" : idioma === "es" ? "Noche" : "Noite"
  }
];


return (
  <main className={`flex min-h-screen w-full ${fundo}`}>

    {/* MENU LATERAL */}
    <aside className="bg-blue-950 text-white min-h-screen w-44 shrink-0 p-5">

      <button
        type="button"
        onClick={() => navegar(-1)}
        className="text-2xl mb-3 px-2"
        aria-label={t.voltar}
      >
        ↩
      </button>

      <img
        className="rounded-full w-20 mb-8"
        src="https://valeindependente.com.br/wp-content/uploads/2016/04/logo-oficial-sanico.jpg"
        alt="Logo"
      />

      <nav className="flex flex-col gap-5">
        {t.menu.map((item, index) => (
          <Link
            key={index}
            to={rotas[index]}
            className="block text-left text-sm hover:text-blue-300"
          >
            {item}
          </Link>
        ))}
      </nav>

    </aside>

    {/* CONTEÚDO PRINCIPAL */}
    <div className="flex-1 min-w-0 p-6 md:p-8">

      <div className={`min-h-full rounded-xl shadow-lg p-6 md:p-8 ${cartao}`}>

        {/* CABEÇALHO */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-300 pb-5 mb-6">

          <div className="flex items-center gap-4">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-blue-900 shrink-0"
            >
              <circle cx="12" cy="8" r="5" />
              <path d="M20 21a8 8 0 0 0-16 0" />
            </svg>

<<<<<<< HEAD
=======
      </aside>

      {/* CONTEÚDO PRINCIPAL PREENCHENDO TODA A TELA */}
      <div className={`flex-1 min-w-0 min-h-screen p-6 md:p-10 ${cartao}`}>

        {/* CABEÇALHO */}
        <div className="flex items-center justify-between gap-4 border-b border-gray-300 pb-5 mb-8">

          <div className="flex items-center gap-4">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-blue-900 shrink-0"
            >
              <circle cx="12" cy="8" r="5" />
              <path d="M20 21a8 8 0 0 0-16 0" />
            </svg>

>>>>>>> e7be28116151913765ffe2b9b8b0fa296094eab3
            <div>
              <h1 className="text-2xl font-semibold">
                {t.titulo}
              </h1>

              <p className="text-sm opacity-70">
                {t.subtitulo}
              </p>
            </div>

          </div>

          {/* IDIOMA E TEMA */}
<<<<<<< HEAD
          <div className="flex items-center gap-3">
=======
          <div className="flex items-center gap-3 shrink-0">
>>>>>>> e7be28116151913765ffe2b9b8b0fa296094eab3

            <select
              value={idioma}
              onChange={(e) =>
                setIdioma(e.target.value as "pt" | "en" | "es")
              }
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
<<<<<<< HEAD
              aria-label="alternar tema"
=======
              aria-label="Alternar tema"
>>>>>>> e7be28116151913765ffe2b9b8b0fa296094eab3
            >
              {temaEscuro ? "☀️" : "🌙"}
            </button>

          </div>

        </div>

<<<<<<< HEAD
        {/* FORMULÁRIO */}
        <form
          onSubmit={adicionar}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 px-2 md:px-6"
        >

          {/* NOME */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.nome}</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder={t.nome}
              className={`w-full border rounded-md p-2 ${campo}`}
            />
          </div>

          {/* NASCIMENTO */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.nascimento}</label>
            <input
              type="date"
              value={dataNascimento}
              onChange={(e) => setDataNascimento(e.target.value)}
              className={`w-full border rounded-md p-2 ${campo}`}
            />
          </div>

          {/* CPF */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.cpf}</label>
            <input
              type="text"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              placeholder="000.000.000-00"
              className={`w-full border rounded-md p-2 ${campo}`}
            />
          </div>

          {/* TURMA */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.turma}</label>
            <select
              value={turma}
              onChange={(e) => setTurma(e.target.value)}
              className={`w-full border rounded-md p-2 ${campo}`}
            >
=======
        {/* FORMULÁRIO COMBINADO: LARGURA TOTAL + 2 COLUNAS */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
        >

          {/* Ocupa 100% da largura de ponta a ponta */}
          <div className="md:col-span-2 flex flex-col gap-2 w-full">
            <label className="font-medium">{t.nome}</label>
            <input
              type="text"
              placeholder={t.nome}
              className={`w-full border rounded-md p-3 ${campo}`}
            />
          </div>

          {/* 2 colunas lado a lado */}
          <div className="flex flex-col gap-2 w-full">
            <label className="font-medium">{t.nascimento}</label>
            <input
              type="date"
              className={`w-full border rounded-md p-3 ${campo}`}
            />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label className="font-medium">{t.cpf}</label>
            <input
              type="text"
              placeholder="000.000.000-00"
              className={`w-full border rounded-md p-3 ${campo}`}
            />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label className="font-medium">{t.instituicao}</label>
            <input
              type="text"
              placeholder={t.instituicao}
              className={`w-full border rounded-md p-3 ${campo}`}
            />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label className="font-medium">{t.turma}</label>
            <select className={`w-full border rounded-md p-3 ${campo}`}>
>>>>>>> e7be28116151913765ffe2b9b8b0fa296094eab3
              <option value="">{t.selecionar}</option>
              {t.anos.map((ano, index) => (
                <option key={index} value={ano}>
                  {ano}
                </option>
              ))}
            </select>
          </div>

<<<<<<< HEAD
          {/* TURNO */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.turno}</label>
            <select
              value={turno}
              onChange={(e) => setTurno(e.target.value)}
              className={`w-full border rounded-md p-2 ${campo}`}
            >
              <option value="">{t.selecionar}</option>
              {opcoesTurno.map((opcao) => (
                <option key={opcao.valor} value={opcao.valor}>
                  {opcao.texto}
=======
          <div className="flex flex-col gap-2 w-full">
            <label className="font-medium">{t.turno}</label>
            <select className={`w-full border rounded-md p-3 ${campo}`}>
              <option value="">{t.selecionar}</option>
              {t.turnos.map((turno, index) => (
                <option key={index} value={turno}>
                  {turno}
>>>>>>> e7be28116151913765ffe2b9b8b0fa296094eab3
                </option>
              ))}
            </select>
          </div>

<<<<<<< HEAD
          {/* GÊNERO */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.genero}</label>
            <select
              value={genero}
              onChange={(e) => setGenero(e.target.value)}
              className={`w-full border rounded-md p-2 ${campo}`}
            >
              <option value="">{t.selecionar}</option>
              <option value="Feminino">Feminino</option>
              <option value="Masculino">Masculino</option>
              <option value="Outro">Outro</option>
            </select>
          </div>

          {/* RAÇA/COR */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.raca}</label>
            <select
              value={raca}
              onChange={(e) => setRaca(e.target.value)}
              className={`w-full border rounded-md p-2 ${campo}`}
            >
              <option value="">{t.selecionar}</option>
              <option value="Branca">Branca</option>
              <option value="Preta">Preta</option>
              <option value="Parda">Parda</option>
              <option value="Amarela">Amarela</option>
              <option value="Indígena">Indígena</option>
              <option value="Não informada">Não informada</option>
            </select>
          </div>

          {/* NACIONALIDADE */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.nacionalidade}</label>
            <input
              type="text"
              value={nacionalidade}
              onChange={(e) => setNacionalidade(e.target.value)}
              placeholder={t.nacionalidade}
              className={`w-full border rounded-md p-2 ${campo}`}
            />
          </div>

          {/* ENDEREÇO */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.endereco}</label>
            <input
              type="text"
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
              placeholder={t.endereco}
              className={`w-full border rounded-md p-2 ${campo}`}
            />
          </div>

          {/* RESPONSÁVEL */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.nome_responsavel}</label>
            <input
              type="text"
              value={nome_responsavel}
              onChange={(e) => setNomeResponsavel(e.target.value)}
              placeholder={t.nome_responsavel}
              className={`w-full border rounded-md p-2 ${campo}`}
            />
          </div>

          {/* TELEFONE */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.telefone}</label>
            <input
              type="tel"
              value={telefone_responsavel}
              onChange={(e) => setTelefoneResponsavel(e.target.value)}
              placeholder="(00) 00000-0000"
              className={`w-full border rounded-md p-2 ${campo}`}
            />
          </div>

          {/* EMAIL */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">{t.email}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemplo@email.com"
              className={`w-full border rounded-md p-2 ${campo}`}
=======
          <div className="flex flex-col gap-2 w-full">
            <label className="font-medium">{t.email}</label>
            <input
              type="email"
              placeholder={t.email}
              className={`w-full border rounded-md p-3 ${campo}`}
            />
          </div>

          {/* Ocupa 100% da largura de ponta a ponta */}
          <div className="md:col-span-2 flex flex-col gap-2 w-full">
            <label className="font-medium">{t.endereco}</label>
            <input
              type="text"
              placeholder={t.endereco}
              className={`w-full border rounded-md p-3 ${campo}`}
            />
          </div>

          {/* 2 colunas lado a lado */}
          <div className="flex flex-col gap-2 w-full">
            <label className="font-medium">{t.responsavel}</label>
            <input
              type="text"
              placeholder={t.responsavel}
              className={`w-full border rounded-md p-3 ${campo}`}
            />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label className="font-medium">{t.telefone}</label>
            <input
              type="tel"
              placeholder="(00) 00000-0000"
              className={`w-full border rounded-md p-3 ${campo}`}
>>>>>>> e7be28116151913765ffe2b9b8b0fa296094eab3
            />
          </div>

          {/* BOTÕES */}
          <div className="md:col-span-2 flex justify-end gap-4 mt-8">

            <button
<<<<<<< HEAD
              type="button"
              onClick={limparFormulario}
              disabled={carregando}
              className="bg-gray-300 text-gray-800 font-medium py-2 px-6 rounded-md hover:bg-gray-400 disabled:opacity-50"
=======
              type="reset"
              className="bg-gray-300 text-gray-800 font-medium py-2.5 px-6 rounded-md hover:bg-gray-400"
>>>>>>> e7be28116151913765ffe2b9b8b0fa296094eab3
            >
              {t.limpar}
            </button>

            <button
              type="submit"
<<<<<<< HEAD
              disabled={carregando}
              className="bg-blue-800 hover:bg-blue-700 text-white font-semibold py-2 px-8 rounded-md disabled:opacity-50"
            >
              {carregando ? "Enviando..." : t.cadastrar}
=======
              className="bg-blue-900 text-white font-medium py-2.5 px-6 rounded-md hover:bg-blue-700"
            >
              {t.cadastrar}
>>>>>>> e7be28116151913765ffe2b9b8b0fa296094eab3
            </button>

          </div>

        </form>

      </div>
    </div>
  </main>
);
}
