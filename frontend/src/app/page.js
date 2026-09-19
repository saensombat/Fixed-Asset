import "./globals.css";
import Cards from "@/components/Cards";

export default function DashboardLayout({ children }) {
  return (
    <div className="h-full flex bg-gray-50 antialiased">
      <main className="flex-1 overflow-y-auto">
        <Cards />
        {children}
      </main>
    </div>
  );
}