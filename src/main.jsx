import React from 'react'
import ReactDOM from 'react-dom/client'
import { AuthProvider } from 'react-oauth2-code-pkce'
import './index.css'
import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

const authConfig = {
  clientId: '019ef752-3a89-725b-8aee-2dcb8dd043bf',
  authorizationEndpoint: 'https://ils-sso-server.test/oauth/authorize',
  tokenEndpoint: 'https://ils-sso-server.test/oauth/token',
  redirectUri: 'http://localhost:5173/callback',
  
  // Scopes are optional, but you can define them here if you configured them in Passport
  scope: '', 
  
  // This automatically handles the redirect loop back to your app
  onRefreshTokenExpire: (event) => window.confirm('Session expired. Refresh page to continue using the app.') && event.login(),
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppWrapper />);

function AppWrapper() {
    return (
        <AuthProvider authConfig={authConfig}>
            <App />
        </AuthProvider>
    );
}