import {
  AlertColor,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  useMediaQuery,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import ILoginRequest from "../../Shared/Services/Auth/Interface/LoginRequest.interface";
import { useEffect, useState } from "react";
import { useAuth } from "../../Context/UserContext";
import { useNavigate } from 'react-router-dom';
import GetUserPayload from "../../Shared/Services/Jwt/jwtService";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Notice from "../../Components/Notice/Notice";
import snrTransparentLogo from "../../assets/snrTransparentLogo.png";
import PictureOne from "..//..//assets/Picture1.png";

const validation = Yup.object().shape({
  Username: Yup.string().required("Username is Required"),
  Password: Yup.string().required("Password is Required"),
});

function Login() {
  const { LoginUser, message } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [severity, setSeverity] = useState<AlertColor>();
  const isPortrait = useMediaQuery("(orientation: portrait)");
  // const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILoginRequest>({ resolver: yupResolver(validation) });

  const handleLogin = async (form: ILoginRequest) => {

    await LoginUser(form);
    const userPayload = await GetUserPayload();

    if (userPayload == null) {
      setSeverity("error");
      setIsOpen(true);
      return
    } else {
      setSeverity("success");
      // if password reset required, send to reset page
      if (userPayload.IsPasswordReset === "0") {
        navigate('/passwordReset', { replace: true });
        return;
      }

      // default: go to management nav
      navigate('/ManagerPanel', { replace: true });
    }

    setIsOpen(true);
  };

  useEffect(() => {
    document.title = "WMS | Login";
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const onSubmitWithPreventDefault = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Explicitly prevent default submission behavior
    handleSubmit(handleLogin)(); // Call the react-hook-form submit handler
  };

  return (
    <Box
      sx={{
        backgroundColor: "#002060",
        height: "auto",
      }}
      display={"flex"}
    >
      <Notice
        ErrorMessage={message}
        Severity={severity ?? "info"}
        IsSnackbarOpen={isOpen}
        SuccessMessage={message}
        handleSnackbarClose={() => setIsOpen(false)}
      />
      <Box sx={{ flexGrow: 1 }}>
        <Box
          position='absolute'
          top={0}
          right={0}
          py={0}
          component='img'
          src={PictureOne}
          alt='curve'
          sx={{
            transform: "rotate(180deg)",
            width: 500,
          }}
        />
        <Box
          display={"flex"}
          position='absolute'
          bottom={0}
          left={0}
          p={0}
          component='img'
          src={PictureOne}
          alt='S&R'
          sx={{
            width: 500,
            marginX: -5,
          }}
        />
        <Grid
          container
          spacing={2}
          direction='row'
          justifyContent='center'
          alignItems='center'
          sx={{ minHeight: "100vh" }}
        >
          <Grid
            size={{ sm: 5, md: 5, lg: 4 }}
            sx={{
              marginTop: isPortrait
                ? { xs: -10, sm: -50, md: -25 }
                : { xs: -10, sm: -15, md: -25 },
            }}
          >
            <Box display={"flex"} flexDirection={"column"}>
              <Box
                component='img'
                src={snrTransparentLogo}
                alt='curve'
                sx={{
                  width: 150,
                }}
              />
              <Box
                component={"h1"}
                color={"white"}
                width={10}
                fontSize={{ sm: 40, md: 60 }}
              >
                Distribution Center System
              </Box>
            </Box>
          </Grid>
          <Grid
            size={{ sm: 6, md: 5, lg: 4 }}
            sx={{
              marginTop: { xs: 5, sm: 6, md: 5 },
            }}
            display={"flex"}
            justifyContent={"center"}
          >
            <Box
              sx={{
                backgroundColor: "#002060",
                padding: 2,
                border: "solid white .5px",
                borderRadius: 10,
                color: "#FFFFFF",
                zIndex: 3,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  zIndex: -1,
                  borderRadius: "inherit", // Ensures the border and content share the same radius
                  padding: "10px", // Thickness of the border
                  background: "linear-gradient(360deg, #021232, #02256b)",
                  "-webkit-mask":
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  "-webkit-mask-composite": "xor",
                  maskComposite: "exclude",
                },
              }}
              position={"absolute"}
              component={"h2"}
              width={120}
              display={"flex"}
              justifyContent={"center"}
            >
              Hello
            </Box>
            <Box
              sx={{
                marginTop: 5,
                position: "relative",
                padding: 5,
                width: 320,
                maxHeight: 500,
                height: 350,
                borderRadius: 10, // Adjust for your preference
                backgroundColor: "#FFFFFF",
                zIndex: 1,
                // Inner content styles
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  zIndex: -1,
                  borderRadius: "inherit", // Ensures the border and content share the same radius
                  padding: "10px", // Thickness of the border
                  background: "linear-gradient(360deg, gray, lightgray)",
                  "-webkit-mask":
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  "-webkit-mask-composite": "xor",
                  maskComposite: "exclude",
                },
              }}
            >
              <form
                method='POST'
                noValidate
                onSubmit={onSubmitWithPreventDefault}
              >
                <Box display={"flex"} flexDirection={"column"}>
                  <TextField
                    autoComplete='off'
                    label='Username'
                    {...register("Username")}
                    error={!!errors.Username}
                    helperText={errors.Username?.message}
                    sx={{ marginY: "2rem" }}
                  />
                  <TextField
                    autoComplete='off'
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position='end'>
                            <IconButton
                              edge='end'
                              onClick={togglePasswordVisibility}
                              onMouseDown={(e) => e.preventDefault()}
                              tabIndex={-1}
                            >
                              {showPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                    label='Password'
                    variant='outlined'
                    fullWidth
                    type={showPassword ? "text" : "password"}
                    error={!!errors.Password}
                    helperText={errors.Password?.message}
                    {...register("Password")}
                    sx={{
                      marginBottom: "1.5rem",
                    }}
                  />
                  <Box display='flex' justifyContent='flex-end'>
                    <Link href='#'>Forgot Password?</Link>
                  </Box>
                  <Button
                    type='submit'
                    sx={{ marginTop: 9, fontSize: 20, borderRadius: 10 }}
                    variant='contained'
                  >
                    Sign In
                  </Button>
                </Box>
              </form>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default Login;
