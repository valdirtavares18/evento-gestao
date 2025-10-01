"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const eventosFake = [
  { id: '1', titulo: "Corrida SESC", data: "2025-10-10", local: "Parque Central", tipo: "Esportivo" },
  { id: '2', titulo: "Feira de Livros", data: "2025-11-05", local: "SESC", tipo: "Cultural" }
];

export default function UsuarioEventos() {
  const router = useRouter();
  const [eventos] = useState(eventosFake);

  function handleCheckin(id: string) {
    router.push(`/evento/${id}/checkin`);
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Meus Eventos</h1>
      <div className="bg-white rounded-lg shadow p-4">
        <ul>
          {eventos.map(ev => (
            <li key={ev.id} className="mb-4 border-b pb-2">
              <div className="font-bold">{ev.titulo}</div>
              <div className="text-sm text-gray-600">{ev.data} | {ev.local} | {ev.tipo}</div>
              <button
                className="mt-2 bg-green-600 hover:bg-green-700 text-white py-1 px-4 rounded"
                onClick={() => handleCheckin(ev.id)}
              >
                Fazer Check-in
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}