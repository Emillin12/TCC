import { Link } from "react-router";
import SanicoImage from "./sanicoo em desenho.png";

export function Welcome() {
  const rotas: Record<string, string> = {
    Entrar: "/paginaInicio",
    Cadastro: "/cadastroSecretarias",
    Login: "/login",
    seguranca: "/seguranca",
  };

  return (
    <main className="min-h-screen">

      {/* Cabeçalho */}
      <div className="bg-blue-900 text-white flex items-center p-4 relative">
        <img
          className="rounded-full w-20 h-20 object-cover"
          src="https://valeindependente.com.br/wp-content/uploads/2016/04/logo-oficial-sanico.jpg"
          alt="Logo da escola"
        />

        <p className="text-2xl ml-4">
          Escola Estadual Sanico Teles
        </p>

        <Link to={rotas["Entrar"]}>
          <button className="bg-blue-950 text-white px-3 py-1 text-xl rounded-md absolute right-4 top-7">
            Entrar
          </button>
        </Link>
      </div>

      {/* Conteúdo principal */}
      <div className="flex flex-row items-center justify-around gap-10 p-10">

        {/* Botões do lado esquerdo */}
        <div className="flex flex-col gap-8 w-80">

          <Link to={rotas["Cadastro"]}>
            <div className="rounded-xl bg-white p-6 shadow-lg outline outline-black/5 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-indigo-100 cursor-pointer">
              <div className="text-xl font-medium text-black">
                Cadastro
              </div>
              <p className="text-gray-500">
                Cadastre-se e mantenha os dados sempre atualizados.
              </p>
            </div>
          </Link>

          <Link to={rotas["Login"]}>
            <div className="rounded-xl bg-white p-6 shadow-lg outline outline-black/5 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-indigo-100 cursor-pointer">
              <div className="text-xl font-medium text-black">
                Login
              </div>
              <p className="text-gray-500">
                Acesse sua conta com segurança e privacidade.
              </p>
            </div>
          </Link>

          <Link to={rotas["seguranca"]}>
            <div className="rounded-xl bg-white p-6 shadow-lg outline outline-black/5 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-indigo-100 cursor-pointer">
              <div className="text-xl font-medium text-black">
                Segurança
              </div>
              <p className="text-gray-500">
                Segurança e privacidade em primeiro lugar.
              </p>
            </div>
          </Link>

        </div>

        {/* Imagem do lado direito */}
        <div className="flex justify-center items-center">
          <img
            src={SanicoImage}
            alt="Imagem da Escola Sanico Teles"
            className="w-full max-w-2xl rounded-xl shadow-lg object-contain"
          />
        </div>

      </div>
    </main>
  );
}