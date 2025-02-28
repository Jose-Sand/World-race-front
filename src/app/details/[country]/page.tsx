"use client"
import { useParams } from "next/navigation";

export default function CountryDetail() {
  const { country } = useParams();
  return <h1>Detalles de {country}</h1>;
}
