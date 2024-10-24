import { Container } from "@setia/ui";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <div className="min-h-screen bg-black w-screen">
      <Container className="h-full p-0" maxWidth="mobile">
        <Outlet />
      </Container>
    </div>
  );
};
