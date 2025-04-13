import { PaymentPopup } from "@/components/Payment";
import { Container } from "@setia/ui";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  const referrer = document.referrer;
  console.log("REFERRER: ", referrer);
  return (
    <div className="">
      <Container className="min-h-screen p-0">
        <Outlet />
        <PaymentPopup />
      </Container>
    </div>
  );
};
