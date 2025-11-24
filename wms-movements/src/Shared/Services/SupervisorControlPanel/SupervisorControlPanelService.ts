import IClientRequest from "../../Interface/ClientRequest.interface";
import { Client } from "../AxiosService";
import ISupervisorControlPanel from "../../../Features/SupervisorControlPanel/Interface/SupervisorControlPanel.interface";
import ISupervisorPoDetails from "../../../Features/SupervisorControlPanel/Interface/SupervisorPoDetails.interface";
import ICurrentDoorTeam from "../../../Features/SupervisorControlPanel/Interface/CurrentDoorTeam.interface";
import IApiResponse from "./Interface/ApiResponse";
import IAsnDetails from "../../../Features/SupervisorControlPanel/Interface/IAsnDetails.interface";
import IFootprintDetails from "../../../Features/SupervisorControlPanel/Interface/FootPrintDetails.interface";

// Get SupervisorPanel
export const fetchDoorTeamSupervisorPanel = async (
  id: number,
): Promise<{ data: ISupervisorControlPanel[] }> => {
  const request: IClientRequest = {
    method: "GET",
    url: `DoorTeam/CurrentSupervisorPanel?userId=${id}`,
  };

  const response = await Client(request);
  return {
    data: response.data as ISupervisorControlPanel[],
  };
};

// Check if Open
export const checkIfOpen = async (): Promise<{ data: ICurrentDoorTeam[] }> => {
  const request: IClientRequest = {
    method: "GET",
    url: `DoorTeam/current-door-team`,
  };

  try {
    const response = await Client(request);

    if (response && response.data && Array.isArray(response.data)) {
      return {
        data: response.data as ICurrentDoorTeam[],
      };
    } else {
      return { data: [] };
    }
  } catch {
    return { data: [] };
  }
};

// Get ASNDetails by containerNumber
export const fetchPoDetailsByContainerNumber = async (
  containerNumber: string,
): Promise<{ data: IAsnDetails[] }> => {
  const request: IClientRequest = {
    method: "POST",
    url: `Asn/GetAsnDetailsByContainerNumber?containerNumber=${containerNumber}`,
  };
  const response = await Client(request);
  return {
    data: response.data as IAsnDetails[],
  };
};

// Get SupervisorPoDetails by ASN
export const fetchPoDetails = async (
  asnNumber: string,
): Promise<{ data: ISupervisorPoDetails }> => {
  const request: IClientRequest = {
    method: "GET",
    url: `PurchaseOrder/SupervisorPoDetails?asn=${asnNumber}`,
  };
  const response = await Client(request);
  return {
    data: response.data as ISupervisorPoDetails,
  };
};

// Update IsOpen
export const updateDoorTeamStatus = async (
  doorTeamsId: number,
  isOpen: boolean,
): Promise<IApiResponse> => {
  const request: IClientRequest = {
    method: "PUT",
    url: `DoorTeam/UpdateIsOpen`,
    data: {
      doorTeamsId,
      isOpen,
    },
  };

  const response = await Client(request);
  return response;
};

// CheckUPC
export const checkUPC = async (
  upc: string,
  itemId: string,
): Promise<boolean> => {
  const request: IClientRequest = {
    method: "GET",
    url: `PurchaseOrder/CheckUPC?upc=${upc}&itemId=${itemId}`,
  };

  const response = await Client(request);
  return response;
};

// Report to Manager
export const reportToManager = async (
  itemId: string,
  userId: number,
  asnNumber: string,
  description: string,
  purchaseOrderNumber: number,
  doorTeamId: number,
  Upc: string,
): Promise<IApiResponse> => {
  console.log("Parameters being sent to the backend:", {
    itemId,
    userId,
    asnNumber,
    description,
    purchaseOrderNumber,
    doorTeamId,
    Upc,
  });

  const request: IClientRequest = {
    method: "POST",
    url: `InboundOutboundReport/CreateReport`,
    data: {
      itemId,
      userId,
      description,
      status: 1,
      isInbound: true,
      asnNumber,
      purchaseOrderNumber,
      doorTeamId,
      Upc,
    },
  };

  const response = await Client(request);
  return response;
};

// Get Item Force Received Status
export const getItemForceReceivedStatus = async (
  asn: string,
  teamName: string,
  itemId: string,
  purchaseOrderNumber: number,
) => {
  const request = {
    method: "POST" as const,
    url: `InboundOutboundReport/GetItemForceReceivedStatus`,
    data: {
      asn,
      teamName,
      itemId,
      purchaseOrderNumber,
    },
  };

  const response = await Client(request);
  return response;
};

// Check Hold Zone
export const GetItemMovetoHoldZoneStatus = async (
  asn: string,
  teamName: string,
  itemId: string,
  purchaseOrderNumber: number,
) => {
  const request = {
    method: "POST" as const,
    url: `InboundOutboundReport/GetItemMovetoHoldZoneStatus`,
    data: {
      asn,
      teamName,
      itemId,
      purchaseOrderNumber,
    },
  };

  const response = await Client(request);
  return response;
};

// Create door team detail
export const createDoorTeamDetail = async (data: {
  DoorTeamlId: ISupervisorControlPanel["DoorTeamId"];
  Upc: string | undefined;
}) => {
  const request: IClientRequest = {
    method: "POST",
    url: `DoorTeamDetail/CreateDetails`,
    data: data,
  };

  const response = await Client(request);
  return response;
};

// Update IsPalletize
export const updatePalletizeStatus = async (
  doorTeamDetailId: number,
  doorTeamId: number,
  isPalletize: boolean,
): Promise<IApiResponse> => {
  const request: IClientRequest = {
    method: "PUT",
    url: `DoorTeamDetail/UpdateIsPalletize`,
    data: {
      doorTeamDetailId,
      doorTeamId,
      isPalletize,
      hasCaseCode: false,
    },
  };

  const response = await Client(request);
  return response;
};

// Update HasCaseCode
export const updateHasCaseCodeStatus = async (
  doorTeamDetailId: number,
  doorTeamId: number,
  hasCaseCode: boolean,
): Promise<IApiResponse> => {
  const request: IClientRequest = {
    method: "PUT",
    url: `DoorTeamDetail/UpdateHasCaseCode`,
    data: {
      doorTeamDetailId,
      doorTeamId,
      hasCaseCode,
    },
  };

  const response = await Client(request);
  return response;
};

// Update IsMixed
export const updateIsMixedStatus = async (
  doorTeamsId: number,
  isMixed: boolean,
): Promise<IApiResponse> => {
  const request: IClientRequest = {
    method: "POST",
    url: `DoorTeam/UpdateIsMixed`,
    data: {
      doorTeamsId,
      isMixed,
    },
  };

  const response = await Client(request);
  return response;
};

// Update IsCompleted in Door Team Detail
export const updateIsCompletedStatus = async (
  doorTeamDetailId: number,
  upc: string,
  isCompleted: boolean,
): Promise<IApiResponse> => {
  const request: IClientRequest = {
    method: "PUT",
    url: `DoorTeamDetail/UpdateIsCompleted?doorTeamDetailId=${doorTeamDetailId}&upc=${upc}`,
    data: {
      isCompleted,
    },
  };

  const response = await Client(request);
  return response;
};

// Create Footprint
export const createFootprint = async (data: {
  Tie: number;
  Hi: number;
  UnitQuantity: number;
  Upc: string;
  SKU: string;
}) => {
  const request: IClientRequest = {
    method: "POST",
    url: `Footprint/CreateFootprint`,
    data: data,
  };

  try {
    const response = await Client(request);
    return response;
  } catch (error) {
    console.error("Error creating footprint:", error);
    throw error;
  }
};

// Resume receiving
export const ResumeReceiving = async (
  asnNumber: string,
  SKU: string,
  PONumber: number,
): Promise<any[]> => {
  const request: IClientRequest = {
    method: "GET",
    url: `PurchaseOrder/GetTotalCase?asnNumber=${asnNumber}&SKU=${SKU}&PONumber=${PONumber}`,
  };

  const response = await Client(request);
  const responseData = response.data;
  return responseData;
};

const GetDoorTeamDetailByIdSku = async (doorTeamId: number, sku: number) => {
  const request: IClientRequest = {
    method: "GET",
    url: `DoorTeamDetail/GetDoorTeamDetailsByIdSku?doorTeamId=${doorTeamId}&&sku=${sku}`,
  };

  return await Client(request);
};

const UpdateFootPrint = async (data: IFootprintDetails) => {
  const request: IClientRequest = {
    method: "POST",
    url: "footprint/UpdateFootprint",
    data: data,
  };

  return await Client(request);
};

const GetItemReportStatus = async (
  asn: string,
  teamName: string,
  itemId: string,
  purchaseOrderNumber: number,
) => {
  const request = {
    method: "POST" as const,
    url: `InboundOutboundReport/GetItemReportStatus`,
    data: {
      asn,
      teamName,
      itemId,
      purchaseOrderNumber,
    },
  };

  const response = await Client(request);
  return response;
};

const UpdateStatusInboundReport = async (doorTeamId: number, sku: number) => {
  const request: IClientRequest = {
    method: "GET",
    url: `InboundOutboundReport/UpdateStatusInboundReport?doorTeamId=${doorTeamId}&&sku=${sku}`,
  };

  return await Client(request);
};

const UpdateIsCompletedHoldSku = async (doorTeamId: number, upc: string) => {
  const request: IClientRequest = {
    method: "PUT",
    url: `doorTeamDetail/UpdateIsCompletedHoldSku?doorTeamId=${doorTeamId}&&upc=${upc}`,
  };

  return await Client(request);
};

const GetTotalReceivedCases = async (
  asnNumber: string,
  upc: string,
  PONumber: number,
) => {
  const request: IClientRequest = {
    method: "GET",
    url: `purchaseOrder/GetTotalCase?asnNumber=${asnNumber}&&upc=${upc}&&PONumber=${PONumber}`,
  };

  return await Client(request);
};

const SupervisorService = {
  GetDoorTeamDetailByIdSku,
  UpdateFootPrint,
  GetItemReportStatus,
  UpdateStatusInboundReport,
  UpdateIsCompletedHoldSku,
  GetTotalReceivedCases,
};

export default SupervisorService;
