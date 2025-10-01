export default function TableExport({ onExport }) {
  return (
    <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg" onClick={onExport}>
      Exportar para Excel/CSV
    </button>
  );
}