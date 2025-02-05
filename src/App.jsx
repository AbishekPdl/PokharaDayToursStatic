import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
// import "./assets/css/login.css"
// import SuperAdminDashboard from "./pages/SuperAdminDashboard";

function App() {

  return (
    <>
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
      </BrowserRouter>
      {/* <SuperAdminDashboard/> */}

    </div>
    
    </>
  );
}

export default App;
