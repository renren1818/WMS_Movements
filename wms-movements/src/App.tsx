import { ThemeProvider } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import Router from "./Route/Router";
import theme from "./Theme/Theme";
import { UserProvider } from "./Context/UserContext";
import NetworkErrorAlert from "./Components/NetworkAlertError/NetworkErrorAlert";
import { NotificationProvider } from "./Reusable/Context/NotificationContext";

function App() {
  return (
    <UserProvider>
      <ThemeProvider theme={theme}>
        <NetworkErrorAlert />
        <NotificationProvider>
          <RouterProvider router={Router} />
        </NotificationProvider>
      </ThemeProvider>
    </UserProvider>
  );
}

export default App;