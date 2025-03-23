import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ApolloProvider } from "./ApolloProvider";
import { Layout } from "./layout/Layout";
import { StorePage, StoreSecondPage } from "./pages";

export const App = () => {
  return (
    <ApolloProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/:slug" element={<StorePage />} />
            <Route path="/:slug/2" element={<StoreSecondPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ApolloProvider>
  );
};
