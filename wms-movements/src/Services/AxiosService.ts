import axios from "axios";
import IClientRequest from "../Interfaces/IClientRequest";

export async function Client(request: IClientRequest) {

  const api = import.meta.env.VITE_API_ENDPOINT;

  try {
    const response = await axios({
      method: request.method,
      url: `${api}/${request.url}`,
      data: request.data,
      headers: {
        "Content-Type":
          request.data instanceof FormData ? undefined : "application/json",
      },
      responseType: request.responseType,
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("API call error:", error.response?.data || error.message);
      throw error.response?.data || error.message;
    } else {
      console.error("Unexpected error:", error);
      throw error;
    }
  }
}
