"use client";
import { useCallback, useEffect, useState } from "react";
import Select from "react-select";
import { loadStripe } from "@stripe/stripe-js";
import { config } from "@/utils/config";
import { CheckoutResponse, Countries, CountryTable } from "./lib/definitions";
import { socket } from "@/socket";
import { countriesFlags } from "@/utils/icon";
import { useAuth } from "@/context/auth.context";
import Link from "next/link";

const stripePromise = loadStripe(config.stripeSecretKey); // ⚡ Reemplaza con tu clave pública
type SelectedCountryType = { value: string; label: string; amount: number };
export default function Home() {
  const [selectedCountry, setSelectedCountry] = useState<SelectedCountryType | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [countriesTable, setCountriesTable] = useState<CountryTable[]>([]);
  const [countries, setCountries] = useState<CountryTable[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [transport, setTransport] = useState("N/A");
  const {isAuthenticated} = useAuth();

  const loadCountriesTable = useCallback(async ()=>{
    const response = await fetch(`${config.worldApi}/countries/first-ten`);
    const data = await response.json() as Countries[];
    const countries = data.map(c => {
      const emojiAux = countriesFlags.find(f => f.countryCode.toString() === c.phonecode)?.emoji;
      const emoji = emojiAux ? emojiAux : '';
      return {
        value: `${c.id}`,
        label: c.name + " " +  emoji,
        amount: Number(c.amount),
        code: c.phonecode,
      }
    })
    setCountriesTable(countries);
  },[])

  const loadCountries = useCallback(async ()=>{
    const response = await fetch(`${config.worldApi}/countries`);
    const data = await response.json() as Countries[];
    const countriesAux = data.map(c => {
      const emojiAux = countriesFlags.find(f => f.countryCode.toString() === c.phonecode)?.emoji;
      const emoji = emojiAux ? emojiAux : '';
      return {
        value: `${c.id}`,
        label: c.name + " " + emoji,
        amount: Number(c.amount)
      }
    });
    setCountries(countriesAux);
  }, [])

  useEffect(() => {
    if (socket.connected) {
      onConnect();
    }

    function onConnect() {
      setIsConnected(true);
      setTransport(socket.io.engine.transport.name);

      socket.io.engine.on("upgrade", (transport) => {
        setTransport(transport.name);
      });
    }

    function onDisconnect() {
      setIsConnected(false);
      setTransport("N/A");
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("refresh", loadCountriesTable);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);
  useEffect(()=>{
    loadCountriesTable();
    loadCountries();
  }, [loadCountriesTable, loadCountries]);


  // 🏦 Función para redirigir a Stripe Checkout
  const handleDonate = async () => {
    if (!selectedCountry) return;
    if(amount < 1) return;

    const stripe = await stripePromise;
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ country: selectedCountry.value, amount }),
    });
    if(!response.ok) {
      return;
    }
    const session = await response.json() as CheckoutResponse;
    await stripe?.redirectToCheckout({ sessionId: session.stripeSessionId });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white text-center p-4">
      <h1 className="text-4xl font-bold flex items-center gap-2">
        🌍 World Race: Which Country is the Richest?
      </h1>
      <p className="text-lg mt-2">
        Donate to your country and help it reach the top!
      </p>

      {
        isAuthenticated ? (
          <>
            <div className="mt-4 w-64">
              <label htmlFor="country" className="block text-lg mb-2">
                Select your country:
              </label>
              <Select
                id="country"
                options={countries}
                value={selectedCountry}
                onChange={setSelectedCountry}
                placeholder="Search for a country..."
                className="text-black"
              />
            </div>

            <div className="mt-4 w-64">
              <label htmlFor="country" className="block text-lg mb-2">
                Amount
              </label>
              <input
                type="text"
                id="amount"
                value={`${amount}`}
                onChange={(e) => {
                  if (!e.target.value) {
                    setAmount(0);
                    return;
                  }
                  if(isNaN(Number(e.target.value))) return;
                  setAmount(Number(e.target.value))
                }}
                placeholder="Enter the amount..."
                className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white
                focus:outline-none focus:ring focus:border-blue-300"
              />
            </div>

            <button
              onClick={handleDonate}
              className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md disabled:opacity-50"
              disabled={!selectedCountry}
            >
              {selectedCountry ? `Donate to ${selectedCountry.label}` : "Donate Now"}
            </button>
          </>
        ) : (
          <Link
            href="/auth/login"
            className="mt-3 text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Log In to donate
          </Link>
        )
      }


      <h2 className="mt-6 text-2xl font-semibold">🌍 Global Ranking</h2>
      <div className="mt-4 w-full max-w-md">
        {countriesTable.map((country, index) => (
          <div
            key={country.value}
            className={`flex justify-between p-2 my-1 rounded-lg ${
              selectedCountry?.value === country.value
                ? "bg-yellow-500 text-black font-bold"
                : "bg-gray-800"
            }`}
          >
            <span>
              #{index + 1} {country.label}
            </span>
            <span>${country.amount.toLocaleString()}</span>
          </div>
        ))}
        <div className="invisible">
          <p>Status: { isConnected ? "connected" : "disconnected" }</p>
          <p>Transport: { transport }</p>
        </div>
      </div>
    </div>
  );
}
