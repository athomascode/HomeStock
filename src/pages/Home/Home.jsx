import { Container, Box } from "@mui/material"
import Header from "./components/Header.jsx"


function Home() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ py: 2}}>
        <Header />
        Welcome to HomeStock!
      </Box>
    </Container>
  
  )
}

export default Home
