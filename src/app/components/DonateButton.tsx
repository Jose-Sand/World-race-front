export default function DonateButton({ country }: { country: string }) {
    const handleDonate = () => {
      alert(`Iniciar pago para ${country}`);
    };
  
    return (
      <button 
        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        onClick={handleDonate}
      >
        Donar
      </button>
    );
  }
  