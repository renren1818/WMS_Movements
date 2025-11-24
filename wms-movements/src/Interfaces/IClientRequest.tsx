import { Method, ResponseType } from "axios";

interface IClientRequest {
  method: Method;
  url: string;
  data?: unknown;
  responseType?: ResponseType; 
}

export default IClientRequest;