import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Contact from "./components/Contact";
import About from "./components/About";
import Nav from "./components/Nav";
import Product from "./components/Products";
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: "#6d1b7b"},
    secondary: {
      main: "#e64a19"}
  }
})





export default function App() {
  return (
    <ThemeProvider theme = {theme}>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route index element={<Home />} />
          <Route path="About" element={<About />} />
          <Route path="Contact" element={<Contact />} />
          <Route path="Products" element={<Product />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
