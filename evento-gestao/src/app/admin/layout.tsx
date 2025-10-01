export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-60 bg-blue-900 text-white hidden md:block">
        <div className="p-6 font-bold text-2xl">Admin</div>
        <nav className="flex flex-col gap-2 px-4">
          <a href="/admin" className="hover:bg-blue-800 rounded p-2">Dashboard</a>
          <a href="/admin/organizacao/1" className="hover:bg-blue-800 rounded p-2">Eventos</a>
          <a href="/admin/organizacao/1/relatorio/1" className="hover:bg-blue-800 rounded p-2">Relatórios</a>
        </nav>
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}