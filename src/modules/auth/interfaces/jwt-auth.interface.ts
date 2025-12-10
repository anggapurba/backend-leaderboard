export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  role: string;
}

export interface UserDetail {
  id: number;
  email: string;
}
