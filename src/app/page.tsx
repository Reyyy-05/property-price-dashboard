import DashboardLayout from "@/components/DashboardLayout";
import EstimationForm from "@/components/EstimationForm";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">
          Peta & Grafik Estimasi
        </h1>
        <div className="flex justify-center md:justify-start">
          <EstimationForm />
        </div>
      </div>
    </DashboardLayout>
  );
}
