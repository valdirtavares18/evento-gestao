"use client";
import { useRouter } from "next/navigation";

export default function AdminOrganizacaoDashboard() {
  const router = useRouter();
  function criarEvento() {
    router.push("./novo-evento");
  }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard da Organização</h1>
      <div className="bg-white rounded-lg shadow p-4">
        <p>Visão geral e lista de eventos da organização serão exibidas aqui.</p>
        <button
          className="mt-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg"
          onClick={criarEvento}
        >
          Criar Novo Evento
        </button>
      </div>
    </div>
  );
}