import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { handelLogin } from "../Redux/features/authSlice";

function Login() {
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      auth.user &&
      loginData.email === auth.user.email &&
      loginData.password === auth.user.password
    ) {
      console.log(loginData,auth.user,auth);
      
      dispatch(handelLogin(auth.user));
      setMessage("✅ Login Successful");
    } else {
      setMessage("❌ Invalid Email or Password");
    }

    setLoginData({
      email: "",
      password: "",
    });
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f4f4f4",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "350px",
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={loginData.email}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={loginData.password}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "green",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        <h3 style={{ textAlign: "center", marginTop: "20px" }}>
          {message}
        </h3>

        {auth.isLogin && (
          <div style={{ marginTop: "20px" }}>
            <h4>Welcome</h4>
            <p>Name: {auth.user.name}</p>
            <p>Email: {auth.user.email}</p>
          </div>
        )}
      </form>
    </div>
  );
}

export default Login;