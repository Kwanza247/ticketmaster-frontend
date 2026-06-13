import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";

import MyTicketsPage from "../pages/tickets/MyTicketsPage";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<LoginPage />}
        />

        <Route
          path="/my-tickets"
          element={<MyTicketsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;