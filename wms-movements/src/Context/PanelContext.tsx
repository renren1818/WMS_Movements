import { ReactNode, useState, createContext, useContext } from "react";
import IExpirationDate from "../Features/SupervisorControlPanel/Interface/ExpirationDate.interface";

type PanelContextType = {
  panelOntoggle: boolean;
  SetPanelOntoggle: (params: boolean) => void;

  isIconize: boolean;
  SetIsIconize: (params: boolean) => void;

  blockStackName: boolean;
  SetBlockStackName: (params: boolean) => void;

  showDrawer: boolean;
  SetShowDrawer: (params: boolean) => void;

  transactionType: string;
  SetTransactiontype: (params: string) => void;

  totalCaseConfigMatch: boolean | null;
  SetTotalConfigMatch: (params: boolean | null) => void;

  caseConfig: number;
  SetCaseConfig: (params: number) => void;

  originalCaseConfig: number;
  SetOriginalCaseConfig: (params: number) => void;

  lpnToPrint: IExpirationDate[];
  SetLpnToPrint: (params: IExpirationDate[]) => void;

  currentDoorHasImages: boolean;
  SetCurrentDoorHasImages: (params: boolean) => void;

  currentSkuCompleted: boolean;
  SetCurrentSkuCompleted: (params: boolean) => void;

  toggleMovementLogs: boolean;
  SetToggleMovementLogs: (params: boolean) => void;

  //   listMovementLogs: any[];
  //   SetListMovementLogs: (params: any[]) => void;
};

type Props = { children: ReactNode };

const PanelContext = createContext<PanelContextType | undefined>(undefined);

export function PanelStateContext({ children }: Props) {
  const [panelOntoggle, setPanelOntoggle] = useState<boolean>(false);
  const [isIconize, setIsIconize] = useState<boolean>(true);
  const [blockStackName, setBlockStackName] = useState<boolean>(true);
  const [showDrawer, setShowDrawer] = useState(false);
  const [transactionType, setTransactiontype] = useState("Asn");
  const [totalCaseConfigMatch, setTotalConfigMatch] = useState<boolean | null>(
    null,
  );
  const [caseConfig, setCaseConfig] = useState(0);
  const [originalCaseConfig, setOriginalCaseConfig] = useState(0);
  const [lpnToPrint, setLpnToPrint] = useState([] as IExpirationDate[]);
  const [currentDoorHasImages, setCurrentDoorHasImages] = useState(false);
  const [currentSkuCompleted, setCurrentSkuCompleted] = useState(false);

  const [toggleMovementLogs, setToggleMovementLogs] = useState<boolean>(false);

  const SetPanelOntoggle = (params: boolean) => setPanelOntoggle(params);
  const SetIsIconize = (params: boolean) => setIsIconize(params);
  const SetBlockStackName = (params: boolean) => setBlockStackName(params);
  const SetShowDrawer = (params: boolean) => setShowDrawer(params);
  const SetTransactiontype = (params: string) => setTransactiontype(params);
  const SetTotalConfigMatch = (params: boolean | null) =>
    setTotalConfigMatch(params);
  const SetCaseConfig = (params: number) => setCaseConfig(params);
  const SetOriginalCaseConfig = (params: number) =>
    setOriginalCaseConfig(params);
  const SetLpnToPrint = (params: IExpirationDate[]) => setLpnToPrint(params);
  const SetCurrentDoorHasImages = (params: boolean) =>
    setCurrentDoorHasImages(params);
  const SetCurrentSkuCompleted = (params: boolean) =>
    setCurrentSkuCompleted(params);
  const SetToggleMovementLogs = (params: boolean) =>
    setToggleMovementLogs(params);

  //   useEffect(() => {}, [panelOntoggle]);

  const panelState = {
    SetPanelOntoggle,
    panelOntoggle,
    SetIsIconize,
    isIconize,
    SetBlockStackName,
    blockStackName,
    SetShowDrawer,
    showDrawer,
    SetTransactiontype,
    transactionType,
    SetTotalConfigMatch,
    totalCaseConfigMatch,
    SetCaseConfig,
    caseConfig,
    SetOriginalCaseConfig,
    originalCaseConfig,
    SetLpnToPrint,
    lpnToPrint,
    SetCurrentDoorHasImages,
    currentDoorHasImages,
    SetCurrentSkuCompleted,
    currentSkuCompleted,
    SetToggleMovementLogs,
    toggleMovementLogs,
    // SetListMovementLogs, listMovementLogs
  };

  return (
    <PanelContext.Provider value={panelState}>{children}</PanelContext.Provider>
  );
}

// Optional: Create a custom hook for easier context consumption
export const usePanelContext = () => {
  const context = useContext(PanelContext);
  if (!context) {
    throw new Error("usePanelContext must be used within a PanelProvider");
  }
  return context;
};
