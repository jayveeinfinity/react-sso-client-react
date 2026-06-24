import { useContext, useEffect, useState } from 'react'
import { AuthContext } from 'react-oauth2-code-pkce'

function App() {
  const { token, login, logOut, idTokenData } = useContext(AuthContext)
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    // If we have an access token, fetch the user's data from Patron Connect
    if (token) {
      fetch('https://ils-sso-server.test/api/user', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(res => res.json())
      .then(data => setUserData(data))
      .catch(err => console.error("Failed to fetch user", err))
    }
  }, [token])

  if (!token) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2>Welcome to the React App</h2>
        <p>You are currently logged out.</p>
        <button onClick={() => login()} style={{ padding: '10px 20px', fontSize: '16px' }}>
          Sign In with Patron Connect
        </button>
      </div>
    )
  }

  return (
    <div style={{ padding: '50px' }}>
      <h2>Dashboard</h2>
      {userData ? (
        <div>
          <p><strong>Welcome,</strong> {userData.name}</p>
          <p><strong>Email:</strong> {userData.email}</p>
        </div>
      ) : (
        <p>Loading user profile...</p>
      )}
      
      <div style={{ marginTop: '20px' }}>
        <button onClick={() => logOut()} style={{ padding: '8px 16px' }}>
          Log Out
        </button>
      </div>
    </div>
  )
}

export default App