"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CadastroPage() {
  const [form, setForm] = useState({ nome: "", telefone: "", cpf: "", senha: "", confirmarSenha: "" });
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function atualizarForm(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleCadastro(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setLoading(true);
    if (form.senha !== form.confirmarSenha) {
      setErro("As senhas não coincidem!");
      setLoading(false);
      return;
    }
    // Substitua por chamada real de API!
    setTimeout(() => {
      router.push("/login");
    }, 1000);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        <div className="flex flex-col items-center gap-2 mb-6">
          <img src="/vercel.svg" alt="Logo" className="w-20 h-20 object-contain" />
          <h2 className="text-xl font-bold text-blue-900">Criar Conta</h2>
        </div>
        <form className="flex flex-col gap-4" onSubmit={handleCadastro}>
          <input className="input" name="nome" placeholder="Nome completo" required value={form.nome} onChange={atualizarForm} />
          <input className="input" name="telefone" placeholder="Telefone" value={form.telefone} onChange={atualizarForm} />
          <input className="input" name="cpf" placeholder="CPF" required value={form.cpf} onChange={atualizarForm} />
          <input className="input" type="password" name="senha" placeholder="Senha" required value={form.senha} onChange={atualizarForm} />
          <input className="input" type="password" name="confirmarSenha" placeholder="Confirme a senha" required value={form.confirmarSenha} onChange={atualizarForm} />
          <button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 rounded-lg" type="submit" disabled={loading}>
            {loading ? "Cadastrando..." : "Cadastrar"}
          </button>
          {erro && <span className="text-red-600 text-sm">{erro}</span>}
        </form>
        <div className="flex justify-center text-sm mt-4">
          <Link href="/login" className="text-blue-600 hover:underline">Já tem uma conta? Entrar</Link>
        </div>
      </div>
    </div>
  );
}