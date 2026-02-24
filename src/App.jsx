import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ListPage from "./pages/ListPage";
import DetailsPage from "./pages/DetailsPage";
import PhotoResult from "./pages/PhotoResult";
import SalaryChart from "./pages/SalaryChart";
import CityMap from "./pages/CityMap";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
      <Route path="/" element={<Login />} />

  <Route element={<ProtectedRoute />}>
            <Route path="/list" element={<ListPage />} />
            <Route path="/details/:id" element={<DetailsPage />} />
     <Route path="/photo" element={<PhotoResult />} />
            <Route path="/chart" element={<SalaryChart />} />
  <Route path="/map" element={<CityMap />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;