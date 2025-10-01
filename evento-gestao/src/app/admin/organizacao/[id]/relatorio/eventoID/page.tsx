"use client";
import { useState } from "react";

function exportarCSV(dados: any[]) {
  const csv = [
    ["Nome", "CPF", "Motivo", "Opt-in LGPD", "Data"].join(","),
    ...dados.map(d =>
      [d.nome, d.cpf, d.perfil, d.lgpd ? "Sim" : "Não", d.data].join(",")
    ),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "relatorio.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function RelatorioEventoPage() {
  // Fake data
  const [presencas] = useState([
    { nome: "João", cpf: "123.456.789-01", perfil: "Atleta", lgpd: true, data: "2025-10-01 08:30" },
    { nome: "Maria", cpf: "234.567.890-12", perfil: "Visitante", lgpd: false, data: "2025-10-01 08:40" },
  ]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Relatório de Atendimentos</h1>
      <div className="bg-white rounded-lg shadow p-4">
        <table className="min-w-full mb-4">
          <thead>
            <tr className="border-b">
              <th className="px-2 py-1 text-left">Nome</th>
              <th className="px-2 py-1 text-left">CPF</th>
              <th className="px-2 py-1 text-left">Motivo</th>
              <th className="px-2 py-1 text-left">Opt-in LGPD</th>
              <th className="px-2 py-1 text-left">Data</th>
            </tr>
          </thead>
          <tbody>
            {presencas.map((p, i) => (
              <tr key={i} className="border-b">
                <td className="px-2 py-1">{p.nome}</td>
                <td className="px-2 py-1">{p.cpf}</td>
                <td className="px-2 py-1">{p.perfil}</td>
                <td className="px-2 py-1">{p.lgpd ? "Sim" : "Não"}</td>
                <td className="px-2 py-1">{p.data}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          className="mt-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg"
          onClick={() => exportarCSV(presencas)}
        >
          Exportar para Excel/CSV
        </button>
      </div>
    </div>
  );
}