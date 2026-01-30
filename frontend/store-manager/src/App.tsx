import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ApolloProvider } from './ApolloProvider'
import { Layout } from './layout/Layout'
import { ROUTES } from './constants/routes'
import { Homepage } from './pages/Home/Homepage'
import { SignInPage } from './pages/Auth/SignInPage'
import { OnboardingPage } from './pages/Onboarding/OnboardingPage'
import { QuestionsPage } from './pages/Question/QuestionsPage'
import { FundraisingPage } from './pages/Fundraising/FundraisingPage'
import { TipsPage } from './pages/Tips/TipsPage'
import { Toaster } from '@setia/ui'
import { AnalyticsPage } from './pages/Analytics/AnalyticsPage'
import { VerificationPage } from './pages/Verification/VerificationPage'
import { ThemesPage } from './pages/Themes/ThemesPage'
import AddProductPage from './pages/Products/AddProductPage'
import EditProductPage from './pages/Products/EditProductPage'
import { OnboardingProfilePage } from './pages/Onboarding/OnboardingProfile'
import { OnboardingStorePage } from './pages/Onboarding/OnboardingStore'
import { OnboardingSocialMediaPage } from './pages/Onboarding/OnboardingSocialMedia'
import { OnboardingSuccessPage } from './pages/Onboarding/OnboardingSuccess'
import ProfilePage from './pages/Profile/ProfilePage'
import FundraisingDetailPage from './pages/Fundraising/FundraisingDetailPage'
import StorePage from './pages/Store/StorePage'
import CalendarBookingPage from './pages/CalendarBooking/CalendarBookingPage'
import { ProjectEarningsPage } from './pages/Earnings/ProjectEarningsPage'
import { WalletEarningsPage } from './pages/Earnings/WalletEarningsPage'
import { PrivacyPolicy } from './pages/PrivacyPolicy/PrivacyPolicy'
import { AppLayout } from './layout/AppLayout'
import NotFound from './pages/NotFound'
import { TestPage } from './pages/Test/TestPage'
import { OauthCallbackPage } from './pages/Auth/OauthCallbackPage'
export const App = () => {
  return (
    <ApolloProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path={ROUTES.SIGN_IN} element={<SignInPage />} />
            <Route path={ROUTES.PRIVACY_POLICY} element={<PrivacyPolicy />} />

            {/** Authenticated Routes */}
            <Route element={<Layout />}>
              <Route
                path={ROUTES.ONBOARDING_PROFILE}
                element={<OnboardingProfilePage />}
              />
              <Route
                path={ROUTES.ONBOARDING_STORE}
                element={<OnboardingStorePage />}
              />
              <Route
                path={ROUTES.ONBOARDING_SOCIALS}
                element={<OnboardingSocialMediaPage />}
              />
              <Route
                path={ROUTES.ONBOARDING_SUCCESS}
                element={<OnboardingSuccessPage />}
              />
              <Route
                path={ROUTES.OAUTH_GOOGLE_CALLBACK_PAGE}
                element={<OauthCallbackPage />}
              />
              <Route
                path={ROUTES.OAUTH_META_CALLBACK_PAGE}
                element={<OauthCallbackPage />}
              />
              <Route path={ROUTES.HOME} element={<Homepage />} />
              <Route path={ROUTES.STORE} element={<StorePage />} />
              <Route path={ROUTES.ADD_PRODUCT} element={<AddProductPage />} />
              <Route path={ROUTES.EDIT_PRODUCT} element={<EditProductPage />} />
              <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
              <Route
                path={ROUTES.CALENDAR_BOOKING}
                element={<CalendarBookingPage />}
              />
              <Route path={ROUTES.EARNINGS} element={<ProjectEarningsPage />} />
              <Route
                path={ROUTES.EARNINGS_WALLET}
                element={<WalletEarningsPage />}
              />
              <Route path={ROUTES.ANALYTICS} element={<AnalyticsPage />} />
              <Route path={ROUTES.VERIFICATION} element={<VerificationPage />} />
              <Route path={ROUTES.QUESTIONS} element={<QuestionsPage />} />
              <Route path={ROUTES.FUNDRAISING} element={<FundraisingPage />} />
              <Route
                path={ROUTES.FUNDRAISING_DETAILS}
                element={<FundraisingDetailPage />}
              />
              <Route path={ROUTES.TIPS} element={<TipsPage />} />
              <Route path={ROUTES.THEMES} element={<ThemesPage />} />

              <Route path={'/test007'} element={<TestPage />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </ApolloProvider>
  )
}
