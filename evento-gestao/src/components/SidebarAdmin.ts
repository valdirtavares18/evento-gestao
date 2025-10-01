import Link from "next/link";

export default function SidebarAdmin() {
  return (
    <aside className="w-60 bg-blue-900 text-white h-screen flex flex-col py-6 px-4 fixed left-0 top-0 z-20">
      <div className="mb-8 flex flex-col items-center">
        <img src="/vercel.svg" alt="Logo" className="w-20 h-20 mb-2" />
        <h3 className="text-lg font-bold text-center">Administração</h3>
      </div>
      <nav className="flex flex-col gap-2">
        <Link href="/admin" className="hover:bg-blue-800 rounded p-2">Dashboard</Link>
        <Link href="/admin/organizacao/1" className="hover:bg-blue-800 rounded p-2">Eventos</Link>
        <Link href="/admin/organizacao/1/relatorio/1" className="hover:bg-blue-800 rounded p-2">Relatórios</Link>
      </nav>
    </aside>
  );
}