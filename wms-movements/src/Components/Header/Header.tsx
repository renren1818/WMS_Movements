import { AppBar, Badge, Box, IconButton, Menu, MenuItem, TextField, Toolbar, Typography } from "@mui/material";
import { Apps, AccountCircle } from "@mui/icons-material";
import { useEffect, useState } from "react";
import SideNav from "../SideNav/SideNav";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/UserContext";
import LocationStorageKey from "../../Shared/Enum/LocationStorageKey.enum";
import snrTransparentLogo from "..//..//assets/snrTransparentLogo.png";
import { PanelStateContext } from "../../Context/PanelContext";

export default function Header() {
  const { Logout, user } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [show, setIsShow] = useState(false);
  const [role, setRole] = useState("");

  function toggleDrawer() {
    setIsShow(!show);
  }

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const nav = useNavigate();
  const handleClose = () => {
    setAnchorEl(null);
    nav("/");
  };

  useEffect(() => {
    const userRole = localStorage.getItem(LocationStorageKey.ROLE);
    setRole(userRole as string);
  }, []);


  return (
    <PanelStateContext>
      <Box sx={{ flexGrow: 1, zIndex: 9999 }}>
        <SideNav
          ToggleDrawer={toggleDrawer}
          IsVissible={show}
          role={role}
        ></SideNav>
        <AppBar
          position='static'
          sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
          variant='elevation'
        >
          <Toolbar>
            <Box display={"flex"} alignItems={"center"}>
              {/* <IconButton
                size='large'
                edge='start'
                color='inherit'
                aria-label='open drawer'
                onClick={toggleDrawer}
              >
                <Apps />
              </IconButton> */}
              <IconButton
                size='small'
                edge='start'
                color='inherit'
                aria-label='open drawer'
                onClick={() => { }}
              >
                <Box
                  component='img'
                  src={snrTransparentLogo}
                  alt='S&R'
                  sx={{
                    width: 90,
                    padding: 1,
                    display: {
                      xs: "none",
                      md: "block",
                    },
                  }}
                />
              </IconButton>
            </Box>

            <Typography
              variant='h6'
              noWrap
              component='div'
              sx={{
                flexGrow: 1,
                textAlign: "center",
              }}
            >
              Distribution Center Sytem
            </Typography>
            <Box display={"flex"} alignItems={"center"}>
              <Box
                marginRight={1.5}
                sx={{
                  display: {
                    xs: "none",
                    md: "block",
                  },
                }}
              >
                <Typography>{user?.DisplayName}</Typography>
                <Typography fontSize={11}>User {user?.EmployeeNumber}</Typography>
                <Typography fontSize={11}>User {user?.UserId}</Typography>
              </Box>
              <IconButton
                size='large'
                edge='start'
                color='inherit'
                aria-label='open drawer'
                onClick={handleMenu}
              >
                <Badge badgeContent={4} color='primary'>
                  <AccountCircle />
                </Badge>
              </IconButton>
            </Box>
            <Menu
              id='menu-appbar'
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              sx={{ width: "300px" }}
              slotProps={{
                paper: {
                  sx: { width: 300, zIndex: 2222 },
                },
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "center",
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem sx={{ marginY: 1 }} onClick={handleClose}>
                My Profile
              </MenuItem>
              <MenuItem sx={{ marginY: 1 }}>
                <TextField
                  autoComplete='off'
                  select
                  fullWidth
                  label='Change Role'
                  size='small'
                  slotProps={{
                    select: {
                      native: true,
                    },
                  }}
                  value={role}
                  onChange={(e) => {
                    handleClose();
                    // handleRoleChange(e);
                  }}
                >
                  {user?.Roles?.map((role) => (
                    <option style={{ padding: 1 }} key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </TextField>
              </MenuItem>

              <MenuItem sx={{ marginY: 1 }} onClick={() => Logout()}>
                Log out
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>
        <Box marginX={.5}>
          <Outlet />
        </Box>
      </Box>
    </PanelStateContext>
  );
}
