import { useState } from "react";

function Login() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
  return (
    <div className="login-page">
      <div className="login-success">
        <h1>Welcome back!</h1>
        <p>You are now logged in to LuxeCart.</p>
      </div>
    </div>
  );
}

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Login</h1>
        <p>Access your LuxeCart account</p>

        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <button type="button" onClick={() => setIsLoggedIn(true)}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;