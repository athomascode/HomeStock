import { Route, Routes } from "react-router-dom";
import Inventory from "./pages/Inventory";
import AddItem from "./pages/AddItem";
import NotFound from "./pages/NotFound";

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
