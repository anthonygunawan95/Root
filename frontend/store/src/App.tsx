import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ApolloProvider } from "./ApolloProvider";
import { Layout } from "./layout/Layout";
import { StorePage } from "./pages";

export const App = () => {
  return (
    <ApolloProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/store/:storeID" element={<StorePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ApolloProvider>
  );
};
