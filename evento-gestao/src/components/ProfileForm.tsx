export default function ProfileForm({ options = [], onChange }) {
  return (
    <form className="flex flex-col gap-4">
      <label className="block font-semibold">Qual o seu principal motivo para estar aqui?</label>
      <select
        className="input"
        required
        onChange={e => onChange && onChange(e.target.value)}
      >
        <option value="">Selecione...</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <label className="flex items-center gap-2">
        <input type="checkbox" required />
        <span className="text-gray-700 text-sm">
          Desejo receber mais informações sobre este tipo de evento por e-mail, de acordo com a LGPD.
        </span>
      </label>
    </form>
  );
}