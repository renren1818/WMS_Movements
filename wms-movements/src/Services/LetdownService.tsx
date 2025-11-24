
import { Client } from "../Services/AxiosService";


export const GetLetdownForklift = async (userId: string | number) => {
  try {
    const response = await Client({
      method: "GET",
      url: `OutboundSupervisorLetdown/GetLetdownForklift?userId=${userId}`,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const GetAllLetdownAssignment = async () => {
  try {
    const response = await Client({
      method: "GET",
      url: `OutboundSupervisorLetdown/GetAllLetdownAssignment`,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const CreateLetdownAssignment = async (toAssign: any) => {
  try {
    const response = await Client({
      method: "POST",
      url: `OutboundSupervisorLetdown/CreateLetdownAssignment`,
      data: toAssign
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

const LetdownService = {
  GetLetdownForklift,
  CreateLetdownAssignment
};

export default LetdownService;
