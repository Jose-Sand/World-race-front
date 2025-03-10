import { SignInResponse, SignInType, SignUpType, UserResponse } from "@/app/lib/definitions";
import { config } from "../config";
import { ApiConfig } from "./config";

class Auth extends ApiConfig {
  constructor(base: string) {
    super(base);
  }

  signIn({email, password}: SignInType): Promise<SignInResponse> {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${config.worldApi}/${this.base}/signin`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });
        if(response.status > 399) {
          return reject(response);
        }
        const data = await response.json() as SignInResponse;
        resolve(data);
      } catch (error) {
        console.log('error', error);
        reject(error)
      }
    });
  }

  async authMe(token?: string): Promise<UserResponse> {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${config.worldApi}/${this.base}/auth-me`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if(response.status > 399) {
          reject(response);
        }
        const data = await response.json() as UserResponse;
        resolve(data);
      } catch (error) {
        console.log('error', error);
        reject(error)
      }
    });
  }

  async signUp({name, lastName, email, password}: SignUpType): Promise<SignInResponse> {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${config.worldApi}/${this.base}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, lastName, email, password }),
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

  async updateUser({name, lastName, email, id}: Partial<SignUpType>, token: string): Promise<UserResponse> {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${config.worldApi}/${this.base}/${id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({ name, lastName, email }),
        });

        if(response.status > 399) {
          reject(response);
        }
        const data = await response.json() as UserResponse;
        resolve(data);
      } catch (error) {
        console.log('error', error);
        reject(error)
      }
    });
  }

  async deleteUser(id: string, token: string): Promise<UserResponse> {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${config.worldApi}/${this.base}/${id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });
        if(response.status > 399) {
          reject(response);
        }
        const data = await response.json() as UserResponse;
        resolve(data);
      } catch (error) {
        console.log('error', error);
        reject(error)
      }
    });
  }




}

const auth = new Auth('auth');
export default auth;
