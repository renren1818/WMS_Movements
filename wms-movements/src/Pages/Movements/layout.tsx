import Legend from "../../Components/Map/Legend"
// import Search from "@/components/Blocks/Search";
import BlocksContextProvider from "../../Context/BlockContext";
import { Box, Grid, Stack } from "@mui/material";

export default function BlocksLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {

  return (

    <BlocksContextProvider>
      <Grid container>
        <Grid size={'auto'}>
          <Box width={'150px'} height={'100%'} sx={{ backgroundColor: 'lightpink' }}></Box>
        </Grid>
        <Grid size={'grow'} overflow={'auto'} sx={{ scrollbarWidth: 'thin' }}>
          <Stack direction='row' margin={1} spacing={1} minHeight={'calc(100vh - 150px)'} maxHeight={'calc(100vh - 150px)'} position={'sticky'}>
            <Box
              sx={{
                padding: 1,
                position: 'fixed',
                zIndex: 1000,
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '16px',
                boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                backdropFilter: 'blur(5px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                height: 'calc(100vh - 160px)'
              }}
            >
              <Stack sx={{ justifyContent: 'space-between', height: '95%' }}>
                <Box sx={{ height: 100 }}></Box>
                <Legend />
              </Stack>
            </Box>
            {children}
            {/* <Box
                            sx={{ 
                                position: 'fixed', 
                                right: 35, 
                                width: 300,
                                height: 'auto',
                                padding: 1, 
                                zIndex: 1000, 
                                background: 'rgba(255, 255, 255, 0.2)',
                                borderRadius: '16px',
                                boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                                backdropFilter: 'blur(5px)',
                                border: '1px solid rgba(255, 255, 255, 0.3)'
                            }}
                        >
                             <Search /> 
                        </Box> */}
          </Stack>
        </Grid>
      </Grid>
    </BlocksContextProvider>

  );

}
