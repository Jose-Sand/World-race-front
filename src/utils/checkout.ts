import { CheckoutResponse } from "@/app/lib/definitions";
import { config } from "./config";

type createCheckout = {
  amount: number;
  country: string;
}
const base = 'payments';
export function createCheckout({amount, country}: createCheckout, token = ''): Promise<CheckoutResponse> {
  return new Promise(async (resolve, reject) => {
    try {
      const response = await fetch(`${config.worldApi}/${base}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ currency: 'usd', unit_amount: amount, country }),
      });
      if(response.status > 399) {
        reject(response);
      }
      const data = await response.json() as CheckoutResponse;
      resolve(data);
    } catch (error) {
      console.log('error', error);
      reject(error)
    }
  });
}
