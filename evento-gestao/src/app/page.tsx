import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Bem-vindo!</h1>
      <Link href="/login" className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg">Entrar</Link>
    </div>
  );
}