"use client";

import { useParams } from "next/navigation";

export default function SuccessPage() {
  const params = useParams();
  console.log('session', params.session);

  const handleDownload = () => {
    // Simula la descarga del recibo en PDF
    const pdfUrl = "/sample-receipt.pdf"; // Reemplaza con la URL real
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Receipt.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white text-center p-6">
      <h1 className="text-4xl font-bold text-green-400">🎉 Payment Successful!</h1>
      <p className="text-lg mt-2">Thank you for your donation! Your country is now closer to the top.</p>

      <button
        onClick={handleDownload}
        className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md"
      >
        Download Certificate
      </button>

      <p className="mt-4 text-gray-400">You will be redirected to the homepage in a few seconds...</p>
    </div>
  );
}
