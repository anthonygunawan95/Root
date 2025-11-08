import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ApolloProvider } from './ApolloProvider'
import { Layout } from './layout/Layout'
import { StorePage } from './pages'
import { Toaster } from '@setia/ui'
import NotFound from './pages/NotFound'

export const App = () => {
  return (
    <ApolloProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/:slug" element={<StorePage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </ApolloProvider>
  )
}
