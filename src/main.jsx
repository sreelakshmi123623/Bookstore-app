import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ShareContex from './ContexAPI/ShareContex.jsx'
import AuthContext from './ContexAPI/AuthContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>
   <GoogleOAuthProvider clientId='357469586392-bs8231bthfnns45kfiuq7rhlc4ipb1od.apps.googleusercontent.com'>
   <ShareContex>
    <AuthContext>
        <App />
    </AuthContext>
   </ShareContex>
   </GoogleOAuthProvider>
  </BrowserRouter>
  </StrictMode>,
)
