import { Head } from "./head";
import { Sidebar } from "@/components/sideBar/sidebar";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Head />
      <Sidebar />

      <main className="ml-72 min-h-screen px-6 py-6">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  );
}