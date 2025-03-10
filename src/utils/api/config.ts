

export abstract class ApiConfig {
  base = '';
  token = '';
  constructor(base: string){
    this.base = base;
  }
}
