"use client";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();

  function novo() {
    router.push("/admin/organizacao/1");
  }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard Geral do Sistema</h1>
      <div className="bg-white rounded-lg shadow p-4">
        <p>Lista de organizações cadastradas será exibida aqui.</p>
        <button
          className="mt-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg"
          onClick={novo}
        >
          Cadastrar Nova Organização
        </button>
      </div>
    </div>
  );
}