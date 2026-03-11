import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-6">DTOE</h2>

      <div className="flex flex-col gap-4">
        <Link href="/">Dashboard</Link>
        <Link href="/workflows">Workflows</Link>
      </div>
    </div>
  );
}