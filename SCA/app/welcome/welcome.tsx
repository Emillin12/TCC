
import { Link } from "react-router";
import SanicoImage from "./sanicoo em desenho.png";

export function Welcome() {
  const rotas: Record<string, string> = {
    
    Cadastro: "/cadastroSecretarias",
    Login: "/login",
    seguranca: "/seguranca",
  };

  return (
    <main className="min-h-screen">

      {/* CABEÇALHO */}
      <div className="bg-blue-900 text-white flex items-center p-4 relative">

        <img
          className="rounded-full w-20 h-20 object-cover"
          src="https://valeindependente.com.br/wp-content/uploads/2016/04/logo-oficial-sanico.jpg"
          alt="Logo da escola"
        />

        <p className="text-2xl ml-4">
          Escola Estadual Sanico Teles
        </p>

        

      </div>

      {/* CONTEÚDO PRINCIPAL */}
      <div className="flex flex-row items-center justify-around gap-10 p-10">

        {/* LADO ESQUERDO: ESCRITOS E BOTÕES */}
        <div className="w-full max-w-xl">

          {/* FRASE PRINCIPAL */}
          <div className="text-left mb-6">

            <h1 className="text-5xl font-normal text-black">
              Conectamos
            </h1>

            <p className="text-3xl font-bold mt-2">
              <span className="text-blue-600">escola,</span>{" "}
              <span className="text-green-600">aluno</span>{" "}
              <span className="text-black">e</span>{" "}
              <span className="text-gray-500">futuro!</span>
            </p>

          </div>

          {/* CADASTRO E LOGIN LADO A LADO */}
          <div className="grid grid-cols-2 gap-6 mb-6">

            {/* CADASTRO */}
            <Link
              to={rotas["Cadastro"]}
              className="h-full"
            >
              <div className="h-full min-h-36 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-indigo-100 cursor-pointer">

                <div className="text-xl font-medium text-black">
                  Cadastro
                </div>

                <p className="text-gray-500">
                  Cadastre-se e mantenha os dados sempre atualizados.
                </p>

              </div>
            </Link>

            {/* LOGIN */}
            <Link
              to={rotas["Login"]}
              className="h-full"
            >
              <div className="h-full min-h-36 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-indigo-100 cursor-pointer">

                <div className="text-xl font-medium text-black">
                  Login
                </div>

                <p className="text-gray-500">
                  Acesse sua conta com segurança e privacidade.
                </p>

              </div>
            </Link>

          </div>

          {/* SEGURANÇA */}
          <Link to={rotas["seguranca"]}>
            <div className="w-full min-h-36 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-indigo-100 cursor-pointer">

              <div className="text-xl font-medium text-black">
                Segurança
              </div>

              <p className="text-gray-500">
                Segurança e privacidade em primeiro lugar.
              </p>

            </div>
          </Link>

        </div>

        {/* IMAGEM DO LADO DIREITO */}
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
