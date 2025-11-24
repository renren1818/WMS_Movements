import * as signalR from "@microsoft/signalr";
import ISignalRReceiver from "./interface/SignalRReceiver.interface";
import { toast } from "react-toastify";

const URL = import.meta.env.VITE_MOBILE_SIGNALR_URL;

class OutboundSignalConnector {
  private connection: signalR.HubConnection;
  private subscribers: Array<(signaldata: ISignalRReceiver) => void> = [];
  private pingIntervalId: NodeJS.Timeout | null = null;
  private pongTimeoutId: NodeJS.Timeout | null = null;

  static instance: OutboundSignalConnector;

  private constructor() {
    this.connection = new signalR.HubConnectionBuilder()
      .withUrl(URL)
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    this.connection.on("signalReceived", (message: ISignalRReceiver) => {
      this.subscribers.forEach((handler) => handler(message));
    });

    this.connection.on("Pong", (pongTime: string) => {
      //console.log(`✅ Pong received from server: ${pongTime}`);
      //toast.success("Pong received, connection alive.", { autoClose: 3000 });

      // Clear pong timeout since we received pong
      if (this.pongTimeoutId) {
        clearTimeout(this.pongTimeoutId);
        this.pongTimeoutId = null;
      }
    });

    this.startConnectionWithRetry();
  }

  private startConnectionWithRetry() {
    const start = async () => {
      try {
        await this.connection.start();
        //console.log("✅ SignalR connected.");
        //toast.success("Connected to mobile SignalR server.", { autoClose: 3000 });

        this.startPinging();
      } catch (err) {
        //console.error("SignalR connection failed, retrying in 1s.", err);
        setTimeout(start, 1000);
      }
    };
    start();
  }

  private startPinging() {
    if (this.pingIntervalId) clearInterval(this.pingIntervalId);

    this.pingIntervalId = setInterval(async () => {
      try {
        //console.log("📡 Sending ping to server...");
        await this.connection.invoke("Ping");

        // Set pong timeout detection
        this.pongTimeoutId = setTimeout(() => {
          //console.error("❌ Pong not received, attempting to reconnect...");
          //toast.error("Pong not received, reconnecting...", { autoClose: 1500 });
          this.restartConnection();
        }, 2000); 
      } catch (err) {
        //console.error("Ping failed:", err);
      }
    }, 2000); 
  }

  private async restartConnection() {
    try {
      await this.connection.stop();
    } catch (err) {
      //console.error("Error stopping connection before restart:", err);
    }
    this.startConnectionWithRetry();
  }

  public subscribe(handler: (signaldata: ISignalRReceiver) => void) {
    this.subscribers.push(handler);
  }

  public unsubscribe(handler: (signaldata: ISignalRReceiver) => void) {
    this.subscribers = this.subscribers.filter((h) => h !== handler);
  }

  public SendSignal(signaldata: ISignalRReceiver) {
    this.connection
      .send("SendSignal", signaldata)
      .then(() => console.log("Signal sent"))
      .catch((err) => console.error("SignalR Send failed:", err));
  }

  public static getInstance(): OutboundSignalConnector {
    if (!OutboundSignalConnector.instance) {
      OutboundSignalConnector.instance = new OutboundSignalConnector();
    }
    return OutboundSignalConnector.instance;
  }
}

export default OutboundSignalConnector.getInstance;
