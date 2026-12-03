import { useState } from "react";
import { Link } from "react-router"

export function CadastroSecretarias() {

  
  const inicio = [
    {
      id: 1,
      titulo: "Dados do Usuário",
      descricao: "Preencha os dados abaixo para criar sua conta.",
    },
  ];

  const API = "http://localhost:8081/usuarios";

  type Usuario = {
    nome: string;
    turno: string;
    emailInstitucional: string;
    senha: string;
    masp: string;
    cpf: string;
  };

  const [nome, setNome] = useState("");
  const [masp, setMasp] = useState("");
  const [cpf, setCpf] = useState("");
  const [emailInstitucional, setEmailInstitucional] = useState("");
  const [turno, setTurno] = useState("");
  const [senha, setSenha] = useState("");
   const [mostrarSenha, setMostrarSenha] = useState(false)

  function adicionar() {
    const novoUsuario: Usuario = {
      nome,
      masp,
      cpf,
      emailInstitucional,
      turno,
      senha,
    };

    fetch(`${API}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoUsuario),
    }).then(() => {
      setNome("");
      setMasp("");
      setCpf("");
      setEmailInstitucional("");
      setTurno("");
      setSenha("");
    });
  }

  const rotas: Record<string, string> ={
    "Salvar":"/paginaInicio",
  }

  return (
    <main className="relative flex min-h-screen bg-gray-100 pb-24">
      <aside className="bg-blue-900 text-white min-h-screen w-64 p-6 shrink-0">
        <img
          className="rounded-full w-20 mb-4"
          src="https://valeindependente.com.br/wp-content/uploads/2016/04/logo-oficial-sanico.jpg"
          alt="Logo"
        />
        <h2 className="text-xl font-bold mb-2">Bem Vindo!</h2>
        <p className="mb-2">
          Faça seu cadastro para acessar o Portal Escolar e aproveitar todos os
          recursos disponíveis.
        </p>
      </aside>

      <section className="flex-1 p-8 flex flex-col">
        {/* Cabeçalho centralizado no meio da tela */}
        <header className="mb-8 text-center w-full">
          <h1 className="text-2xl bg-transparent font-bold mb-2">
            Cadastro de Secretários(as)
          </h1>
          <p className="text-gray-700">
            Preencha os dados abaixo para criar sua conta.
          </p>
        </header>

        {/* Card deslocado mais para o lado direito com inputs maiores */}
        <div className="w-full flex justify-center">
          {inicio.map((item) => (
            <div
              key={item.id}
              className="w-full max-w-2xl bg-white rounded-lg p-7 shadow-md border border-gray-300 flex flex-col gap-4"
            >
              <h3 className="text-xl font-bold mb-2 text-left">
                {item.titulo}
              </h3>

              <div className="flex items-center gap-4 w-full">
                <p className="w-48 text-left font-semibold text-gray-900 shrink-0">
                  Nome:
                </p>
                <input
                  placeholder="Nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-4 w-full">
                <p className="w-48 text-left font-semibold text-gray-900 shrink-0">
                  CPF:
                </p>
                <input
                  placeholder="CPF"
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-4 w-full">
                <p className="w-48 text-left font-semibold text-gray-900 shrink-0">
                  E-mail institucional:
                </p>
                <input
                  placeholder="Email"
                  value={emailInstitucional}
                  onChange={(e) => setEmailInstitucional(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-4 w-full">
                <p className="w-48 text-left font-semibold text-gray-900 shrink-0">
                  Turno:
                </p>
                <select value={turno} onChange={(e) => setTurno(e.target.value)}>
                  <option value="">Selecione</option>
                  <option value="MANHA">Matutino</option>
                  <option value="TARDE">Vespertino</option>
                  <option value="NOITE">Noturno</option>
                </select>
              </div>

              <div className="flex items-center gap-4 w-full">
                <p className="w-48 text-left font-semibold text-gray-900 shrink-0">
                  MASP:
                </p>
                <input
                  placeholder="MASP"
                  value={masp}
                  onChange={(e) => setMasp(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-4 w-full">
                <p className="w-48 text-left font-semibold text-gray-900 shrink-0">
                  Senha:
                </p>
                <input
                  placeholder="Senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  type={mostrarSenha ? "text" : "password"}
                />
                  <button
                    type="button"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 $ w-250`}
                    aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                  >
                    {mostrarSenha ? "🙈" : "👁"}
                  </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Link
  to="/paginaInicio"
  onClick={() => adicionar()}
  className="fixed bottom-6 right-6 rounded-full bg-blue-800 hover:bg-blue-700 text-white font-semibold px-5 py-2 shadow-lg cursor-pointer"
>
  Salvar
</Link>
    </main>
  );
}