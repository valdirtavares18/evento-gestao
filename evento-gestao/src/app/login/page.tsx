"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErro("");
    // Fake login
    if (cpf === "admin" && senha === "admin") {
      router.push("/admin");
      return;
    }
    // Substitua por chamada real de API!
    try {
      // const res = await fetch("/api/auth/login", { ... });
      if (cpf && senha) {
        router.push("/usuario/eventos");
      } else {
        setErro("Preencha CPF e senha!");
      }
    } catch {
      setErro("Erro ao fazer login.");
    }
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-200 to-slate-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        <div className="flex flex-col items-center gap-2 mb-6">
          <img src="/vercel.svg" alt="Logo" className="w-20 h-20 object-contain" />
          <h2 className="text-xl font-bold text-blue-900">Acesse a Plataforma</h2>
        </div>
        <form className="flex flex-col gap-4" onSubmit={handleLogin}>
          <input className="input" name="cpf" placeholder="CPF" required value={cpf} onChange={e => setCpf(e.target.value)} />
          <input className="input" type="password" name="senha" placeholder="Senha" required value={senha} onChange={e => setSenha(e.target.value)} />
          <button
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 rounded-lg"
            type="submit"
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
          {erro && <span className="text-red-600 text-sm">{erro}</span>}
          <div className="flex justify-between text-sm mt-2">
            <Link href="/cadastro" className="text-blue-600 hover:underline">Criar Conta</Link>
            <Link href="#" className="text-blue-600 hover:underline">Esqueci minha senha</Link>
          </div>
        </form>
      </div>
    </div>
  );
}