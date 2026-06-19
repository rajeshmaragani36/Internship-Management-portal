import { useState } from "react";
import Navbar from "../components/Navbar";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {

    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    alert("Login Successful");
  };

  return (
    <div>

      <Navbar />

      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={login}>
        Login
      </button>

    </div>
  );
}

export default Login;