const countries = [
    { name: "United States", flag: "🇺🇸", amount: 5000 },
    { name: "Spain", flag: "🇪🇸", amount: 3200 },
    { name: "Mexico", flag: "🇲🇽", amount: 2800 },
  ];
  
  export default function Ranking() {
    return (
      <div className="max-w-md mx-auto bg-white shadow-md p-4 rounded-lg">
        {countries.map((country, index) => (
          <div key={index} className="mb-4">
            <div className="flex justify-between">
              <span className="text-lg">{country.flag} {country.name}</span>
              <span className="font-semibold">${country.amount}</span>
            </div>
            <div className="w-full bg-gray-300 rounded-full h-4 mt-1">
              <div
                className="bg-blue-500 h-4 rounded-full"
                style={{ width: `${(country.amount / 5000) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  