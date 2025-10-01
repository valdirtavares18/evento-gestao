"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NovoEventoPage() {
  const [form, setForm] = useState({ titulo: "", data: "", local: "", tipo: "", recompensa: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function atualizar(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Aqui você pode fazer fetch para salvar evento!
    setTimeout(() => {
      router.push("/admin/organizacao/1");
    }, 1200);
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Novo Evento</h1>
      <form className="bg-white rounded-lg shadow p-4 flex flex-col gap-4 max-w-lg" onSubmit={handleSubmit}>
        <input className="input" name="titulo" placeholder="Título do Evento" required value={form.titulo} onChange={atualizar} />
        <input className="input" type="date" name="data" placeholder="Data" required value={form.data} onChange={atualizar} />
        <input className="input" name="local" placeholder="Local" required value={form.local} onChange={atualizar} />
        <select className="input" name="tipo" required value={form.tipo} onChange={atualizar}>
          <option value="">Tipo do Evento</option>
          <option>Esportivo</option>
          <option>Cultural</option>
        </select>
        <textarea className="input" name="recompensa" placeholder="Descrição da Recompensa" value={form.recompensa} onChange={atualizar} />
        <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg" type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Salvar Evento"}
        </button>
      </form>
    </div>
  );
}