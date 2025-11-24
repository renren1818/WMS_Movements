import * as signalR from "@microsoft/signalr";
import ISignalRReceiver from "./interface/SignalRReceiver.interface";
const api = import.meta.env.VITE_API_ENDPOINT;
const URL = api.replace("/api", "/hub"); //or whatever your backend port is

class Connector {
  private connection: signalR.HubConnection;

  public events: (
    signalReceived: (signaldata: ISignalRReceiver) => void,
  ) => void;
  static instance: Connector;

  constructor() {
    this.connection = new signalR.HubConnectionBuilder()
      .withUrl(URL)
      .withAutomaticReconnect()
      .build();
    this.connection.start().catch((err) => document.write(err));
    this.events = (signalReceived) => {
      this.connection.on("signalReceived", (message) => {
        signalReceived(message);
      });
    };
  }

  public SendSignal = (signaldata: ISignalRReceiver) => {
    this.connection
      .send("SendSignal", signaldata)
      .then(() => console.log("sent"));
  };

  public static getInstance(): Connector {
    if (!Connector.instance) Connector.instance = new Connector();
    return Connector.instance;
  }
}
export default Connector.getInstance;
