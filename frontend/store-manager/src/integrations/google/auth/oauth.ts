import { BASE_REDIRECT_URL } from '@/constants'
import { GOOGLE_ADDITIONAL_SCOPES, GOOGLE_CLIENT_ID, GOOGLE_OAUTH2_BASE_URL } from '../constants'

export const reauthorizeGoogleAccount = () => {
  const params = {
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: `${BASE_REDIRECT_URL}/oauth/google/callback`,
    response_type: 'token',
    scope: GOOGLE_ADDITIONAL_SCOPES.join(' '),
    include_granted_scopes: 'true',
    state: 'pass-through value',
  }

  const form = document.createElement('form')
  form.method = 'GET'
  form.action = GOOGLE_OAUTH2_BASE_URL

  Object.entries(params).forEach(([key, value]) => {
    const input = document.createElement('input')
    input.type = 'hidden'
    input.name = key
    input.value = value
    form.appendChild(input)
  })

  document.body.appendChild(form)
  form.submit()
}