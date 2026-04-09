import { Box, Container } from '@mui/material';

function PageContainer({ children }) {
  return (
    <Box className="app-shell" sx={{ py: { xs: 3, md: 5 } }}>
      <Container maxWidth="lg">{children}</Container>
    </Box>
  );
}

export default PageContainer;
