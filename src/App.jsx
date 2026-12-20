import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  About,
  Dashboard,
  Faq,
  PartnerList,
  SignIn,
  TeamManagement,
  Privacy,
  Terms,
  UserList,
  Transaction,
} from "./page";
import Privacy from "./page/privacy";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="sign-in" element={<SignIn />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="user-list" element={<UserList />} />
        <Route path="partner-list" element={<PartnerList />} />
        <Route path="transaction" element={<Transaction />} />
        <Route path="team-management" element={<TeamManagement />} />
        <Route path="about" element={<About />} />
        <Route path="faq" element={<Faq />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
