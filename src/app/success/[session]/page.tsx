"use client";
import { DateTime } from 'luxon';
import { useParams } from "next/navigation";
import { useState } from 'react';
import { useEffect } from 'react';

export default function SuccessPage() {
  const params = useParams();
  const [countdown, setCountdown] = useState(30);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          window.location.href = '/';
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleDownload = async() => {
    // Simula la descarga del recibo en PDF
    const offset = DateTime.now().toFormat('ZZ');
    const response = await fetch('/api/payments/download-certificate', {
      method: 'POST',
      body: JSON.stringify({ paymentId: params.session, offset }),
    });
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `certification-${params.session}.pdf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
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

      <p className="mt-4 text-gray-400">You will be redirected to the homepage in a {countdown} seconds...</p>
    </div>
  );
}
