import { config } from "../config";
import { ApiConfig } from "./config";

class Payment extends ApiConfig {
  constructor(base: string) {
    super(base);
  }

  downloadCertificate(paymentId: string, offset: string, jwt: string): Promise<Blob> {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${config.worldApi}/${this.base}/pdf/${paymentId}`, {
          method: 'GET',
          redirect: 'follow',
          headers: {
            'x-utc': offset,
            'Authorization': `Bearer ${jwt}`
          },
        });
        if(response.status > 399) {
          return reject(response);
        }

        resolve(response.blob());
      } catch (error) {
        console.log('error', error);
        reject(error)
      }
    });
  }


}

const auth = new Payment('payments');
export default auth;
