export interface ILoginFormValues {
  email: string;
  password: string;
}

export interface IData {
  expiry: string;
  token: string;
  username: string;
}

export interface ILoginRespone {
  data: IData;
  message: string;
  success: boolean;
}

export interface IResponse {
  data?: ILoginRespone | void;
  error?:
    | {
        status: number | undefined;
        data: Record<string, never>;
      }
    | SerializedError;
}

export interface ILoginComponentProps {
  handleLogin: (values: ILoginFormValues) => void;
}
