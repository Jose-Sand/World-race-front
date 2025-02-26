import ProgressBar from "./ProgressBar";
import DonateButton from "./DonateButton";

export default function CountryCard({ name, amount }: { name: string; amount: number }) {
  return (
    <div className="border p-4 rounded-lg shadow-lg flex justify-between items-center">
      <div>
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-gray-600">Total Donado: ${amount.toLocaleString()}</p>
        <ProgressBar progress={(amount / 20000) * 100} />
      </div>
      <DonateButton country={name} />
    </div>
  );
}
