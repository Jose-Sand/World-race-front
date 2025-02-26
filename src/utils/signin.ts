import { SignInResponse } from "@/app/lib/definitions";
import { config } from "./config";

type SignInType = {
  email: string;
  password: string;
}
const base = 'auth';
export function signIn({email, password}: SignInType): Promise<SignInResponse> {
  return new Promise(async (resolve, reject) => {
    try {
      const response = await fetch(`${config.worldApi}/${base}/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      if(response.status > 399) {
        reject(response);
      }
      const data = await response.json() as SignInResponse;
      resolve(data);
    } catch (error) {
      console.log('error', error);
      reject(error)
    }
  });
}
