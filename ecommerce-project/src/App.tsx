import SignupPage from "./pages/SignupPage"
import LoginPage from "./pages/LoginPage"
import EntryDashboard from "./dashboard/EntryDashboard";
import AboutUs from "./dashboard/AboutUs";
import Products from "./dashboard/ProductsTable";
import EditProducts from "./dashboard/EditProducts";
import { Routes, Route } from "react-router";

function App() {
 
  return(
    <Routes>
      <Route path="/" element={<SignupPage/>}></Route>
      <Route path="/login" element = {<LoginPage/>}></Route>
      <Route path="/home" element = {<EntryDashboard/>}></Route>
      <Route path="/about" element = {<AboutUs/>}></Route>
      <Route path="/products" element = {<Products/>}></Route>
      <Route path="/editproduct/:id" element = {<EditProducts/>}></Route>    
    </Routes>
  )
}

export default App
