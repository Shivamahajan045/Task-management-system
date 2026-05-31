import { Container, Navbar as BSNavbar, Button } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import LiveStatus from "./LiveStatus";

export default function Navbar({ lastSync }) {
  const { user, logout } = useAuth();
  const initial = user?.name?.charAt(0)?.toUpperCase() || "?";

  return (
    <BSNavbar expand="md" className="app-navbar">
      <Container>
        <BSNavbar.Brand>
          <span className="brand-logo">⚡</span>
          FlowBoard
        </BSNavbar.Brand>

        <div className="d-flex align-items-center gap-2 ms-auto">
          <LiveStatus lastSync={lastSync} />
          <div className="user-chip d-none d-sm-flex">
            <span className="user-avatar">{initial}</span>
            {user?.name}
          </div>
          <Button className="btn-ghost btn-sm" onClick={logout}>
            Logout
          </Button>
        </div>
      </Container>
    </BSNavbar>
  );
}
