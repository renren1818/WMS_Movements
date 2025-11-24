import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import RootLayout from "../Layout/RootLayout";
import ProtectedRoute from "../Components/ProtectedRoute/ProtectedRoute";
import Roles from "../Shared/Enum/Roles.enum";
import { Block, Login } from "@mui/icons-material";
import ManagementNav from "../Components/ManagementNav/ManagementNav";
import OutboundMovements from "../Pages/Movements/OutboundMovements";


const Router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<RootLayout />}>
      <Route path='login' element={<Login></Login>} />

      <Route path='ManagerPanel' element={<ManagementNav></ManagementNav>}>
        <Route
          path='Movements'
          element={
            <ProtectedRoute
              AllowedRoles={[
                Roles.MANAGER,
              ]}
              Element={<OutboundMovements></OutboundMovements>}
            ></ProtectedRoute>
          }
        />
      </Route>

    </Route>,
  ),
);

export default Router;
