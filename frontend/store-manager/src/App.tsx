import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ApolloProvider } from "./ApolloProvider";
import { Layout } from "./layout/Layout";
import StorePage from "./pages/Store/StorePage";
import { ROUTES } from "./constants/routes";
import { Homepage } from "./pages/Home/Homepage";
import { SignInPage } from "./pages/Auth/SignInPage";
import { SignUpPage } from "./pages/Auth/SignUpPage";
import { OnboardingPage } from "./pages/Onboarding/OnboardingPage";
import { QuestionsPage } from "./pages/Question/QuestionsPage";
import { FundraisingPage } from "./pages/Fundraising/FundraisingPage";
import { TipsPage } from "./pages/Tips/TipsPage";
import { Toaster } from "@setia/ui";
import { AnalyticsPage } from "./pages/Analytics/AnalyticsPage";
export const App = () => {
  return (
    <ApolloProvider>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.SIGN_IN} element={<SignInPage />} />
          <Route path={ROUTES.SIGN_UP} element={<SignUpPage />} />
          <Route path={ROUTES.ONBOARDING} element={<OnboardingPage />} />

          {/** Authenticated Routes */}
          <Route element={<Layout />}>
            <Route path={ROUTES.HOME} element={<Homepage />} />
            <Route path={ROUTES.STORE} element={<StorePage />} />
            <Route
              path={ROUTES.APPOINTMENTS}
              element={<div>APPOINTMENTS</div>}
            />
            <Route path={ROUTES.INCOME} element={<div>INCOME</div>} />
            <Route path={ROUTES.AUDIENCE} element={<div>AUDIENCE</div>} />
            <Route path={ROUTES.ANALYTICS} element={<AnalyticsPage />} />
            <Route path={ROUTES.QUESTIONS} element={<QuestionsPage />} />
            <Route path={ROUTES.FUNDRAISING} element={<FundraisingPage />} />
            <Route path={ROUTES.TIPS} element={<TipsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </ApolloProvider>
  );
};
