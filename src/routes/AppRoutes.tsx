import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";

const MyTickets = () => {
  return (
    <h1 className="text-4xl p-10">
      My Tickets
    </h1>
  );
};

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
          element={<MyTickets />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;