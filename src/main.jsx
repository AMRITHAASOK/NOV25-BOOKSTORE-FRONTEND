import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import SearchContextShare from './context/SearchContextShare.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId="586998016114-7drbb0keqlhnd7qkndn2rlk4i94c8bqh.apps.googleusercontent.com">
      <SearchContextShare>
           <App />
      </SearchContextShare>
      </GoogleOAuthProvider>;
    </BrowserRouter>
  </StrictMode>,
)
