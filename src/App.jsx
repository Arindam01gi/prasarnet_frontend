import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CreateUser from "./components/CreateUser";
import UserList from "./components/UserList";

export default function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Create User</Link> | <Link to="/users">List Users</Link>
      </nav>
      <Routes>
        <Route path="/" element={<CreateUser />} />
        <Route path="/users" element={<UserList />} />
      </Routes>
    </Router>
  );
}
