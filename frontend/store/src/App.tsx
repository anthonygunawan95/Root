import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ApolloProvider } from "./ApolloProvider";
import { Layout } from "./layout/Layout";
import { StorePage } from "./pages";
import { Toaster } from "@setia/ui";

export const App = () => {
  return (
    <ApolloProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/:slug/:themeId" element={<StorePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </ApolloProvider>
  );
};
