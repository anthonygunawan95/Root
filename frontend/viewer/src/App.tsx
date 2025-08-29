import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ApolloProvider } from './ApolloProvider'
import { Toaster } from '@setia/ui'
import { ViewerPage } from './pages'

export const App = () => {
  return (
    <ApolloProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ViewerPage />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </ApolloProvider>
  )
}
