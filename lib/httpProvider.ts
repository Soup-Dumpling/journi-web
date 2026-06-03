import axios, { AxiosError } from "axios";
import https from "https";

export interface HttpProviderError {
  status?: number;
  data: unknown;
}

export class HttpProvider {
  private httpsAgent = new https.Agent({
    rejectUnauthorized: !process.env.ALLOW_UNAUTHORIZED,
  });

  constructor(private token: string | null = null) {}

  public async get<TResponse>(
    url: string,
    includeToken: boolean = true,
  ): Promise<TResponse> {
    const headers: Record<string, string> = {};
    if (this.token && includeToken) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }
    const response = await axios.get<TResponse>(url, {
      httpsAgent: this.httpsAgent,
      headers: headers,
    });

    return response.data;
  }

  public async post<TRequest, TResponse = void>(
    url: string,
    data: TRequest,
  ): Promise<TResponse> {
    try {
      const headers: Record<string, string> = {};
      if (this.token) {
        headers["Authorization"] = `Bearer ${this.token}`;
      }
      const response = await axios.post<TResponse>(url, data, {
        httpsAgent: this.httpsAgent,
        headers: headers,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  public async put<TRequest, TResponse = void>(
    url: string,
    data: TRequest,
  ): Promise<TResponse> {
    try {
      const headers: Record<string, string> = {};
      if (this.token) {
        headers["Authorization"] = `Bearer ${this.token}`;
      }
      const response = await axios.put<TResponse>(url, data, {
        httpsAgent: this.httpsAgent,
        headers: headers,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  public async delete<TRequest, TResponse = void>(
    url: string,
    data: TRequest,
  ): Promise<TResponse> {
    try {
      const headers: Record<string, string> = {};
      if (this.token) {
        headers["Authorization"] = `Bearer ${this.token}`;
      }
      const response = await axios.delete<TResponse>(url, {
        httpsAgent: this.httpsAgent,
        headers: headers,
        data: data,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  public async deleteWithoutRequest<TResponse = void>(
    url: string,
  ): Promise<TResponse> {
    try {
      const headers: Record<string, string> = {};
      if (this.token) {
        headers["Authorization"] = `Bearer ${this.token}`;
      }
      const response = await axios.delete<TResponse>(url, {
        httpsAgent: this.httpsAgent,
        headers: headers,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Helper to handle Axios errors safely in TS
  private handleError(error: unknown): HttpProviderError {
    const axiosError = error as AxiosError;
    return {
      status: axiosError.response?.status,
      data: axiosError.response?.data,
    };
  }
}

export default HttpProvider;

axios.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (typeof window !== "undefined") {
      const event = new Event(`httpError`);
      document.dispatchEvent(event);
    }
    return Promise.reject(error);
  },
);
