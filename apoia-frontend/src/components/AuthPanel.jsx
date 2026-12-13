import { useState } from "react";
import { getAuthData, login, logout, register } from "../services/api";

export default function AuthPanel({ onAuthChange }) {
  const [auth, setAuth] = useState(() => getAuthData());
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("samuel@apoiaplus.com");
  const [senha, setSenha] = useState("123");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      if (modoCadastro) {
        await register(nome, email, senha);
      }
      const dados = await login(email, senha);
      setAuth(dados);
      onAuthChange?.(dados);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  function handleLogout() {
    logout();
    setAuth(null);
    onAuthChange?.(null);
  }

  if (auth) {
    const identificador = auth.nome || auth.name || auth.email;
    return (
      <div className="flex items-center gap-3 text-sm">
        <span>
          Olá, <strong>{identificador}</strong> ({auth.role})
        </span>
        <button
          type="button"
          onClick={handleLogout}
          className="px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700"
        >
          Sair
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2 text-sm">
      {modoCadastro && (
        <input
          type="text"
          placeholder="Seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
          className="border rounded px-2 py-1"
        />
      )}
      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="border rounded px-2 py-1"
      />
      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        required
        className="border rounded px-2 py-1"
      />
      <button
        type="submit"
        disabled={carregando}
        className="px-3 py-1 rounded bg-emerald-600 text-white hover:bg-emerald-700"
      >
        {carregando ? "Entrando..." : modoCadastro ? "Cadastrar e Entrar" : "Entrar"}
      </button>
      <button
        type="button"
        onClick={() => setModoCadastro(!modoCadastro)}
        className="underline text-xs text-slate-600"
      >
        {modoCadastro ? "Já tenho conta" : "Criar conta"}
      </button>
      {erro && <span className="text-red-600 text-xs">{erro}</span>}
    </form>
  );
}