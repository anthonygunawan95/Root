import { PaymentPopup } from "@/components/Payment";
import { Container } from "@setia/ui";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <div className="">
      <Container className="min-h-screen p-0" maxWidth="mobile">
        <Outlet />
        <PaymentPopup />
      </Container>
    </div>
  );
};
