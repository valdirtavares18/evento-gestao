"use client";
import { useState } from "react";
import QRCodeDisplay from "@/components/QRCodeDisplay";

export default function EventoCheckinPage() {
  const [perfil, setPerfil] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [feito, setFeito] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Aqui você pode fazer fetch para salvar o check-in
    setFeito(true);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
      <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-8">
        <h2 className="text-2xl font-bold text-blue-900 mb-2">Nome do Evento</h2>
        <p className="text-gray-600 mb-4">Detalhes do evento, local, data, etc...</p>
        {!feito ? (
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label className="block font-semibold">Qual o seu principal motivo para estar aqui?</label>
            <select className="input" required value={perfil} onChange={e => setPerfil(e.target.value)}>
              <option value="">Selecione...</option>
              <option>Sou Atleta</option>
              <option>Sou Visitante/Acompanhante</option>
              <option>Sou Colaborador/Voluntário</option>
            </select>
            <label className="flex items-center gap-2">
              <input type="checkbox" required checked={optIn} onChange={e => setOptIn(e.target.checked)} />
              <span className="text-gray-700 text-sm">
                Desejo receber mais informações sobre este tipo de evento por e-mail, de acordo com a LGPD.
              </span>
            </label>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg" type="submit">
              Confirmar Presença e Obter Recompensa
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center">
            <p className="text-green-600 font-bold mb-2">Presença Confirmada!</p>
            <QRCodeDisplay value="https://meuevento.com/participante/1" />
            <span className="text-gray-600 text-sm mt-2">Mostre esse QR Code na entrada para validar seu check-in.</span>
          </div>
        )}
      </div>
    </div>
  );
}