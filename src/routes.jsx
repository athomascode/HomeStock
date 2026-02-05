import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Inventory from "./pages/Inventory";
import AddItem from "./pages/AddItem.jsx";
import NotFound from "./pages/NotFound.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Inventory />} />
      <Route path="/addItem" element={<AddItem />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
export default AppRoutes
