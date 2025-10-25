import AppRoutes from "./components/AppRoutes";
import { BrowserRouter } from "react-router-dom";
// import './App.css'

function App() {
  return (
    <div className="border-bottom" style={{minHeight: "100vh"}}>
      <BrowserRouter basename="/">
        <AppRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
