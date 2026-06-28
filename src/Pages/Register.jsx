import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { handelRegister , handelLogin } from "../Redux/features/authSlice";

function Register() {
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    dispatch(handelRegister(formData));

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  }

  useEffect(() => {
    console.log("Redux State:", auth);
  }, [auth]);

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
        <h2 style={{ textAlign: "center" }}>Register</h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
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
          value={formData.password}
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
            background: "blue",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Register
        </button>

        <br />
        <br />

        <h4>Redux Data</h4>
        <p>
          <strong>Login:</strong> {auth.isLogin ? "True" : "False"}
        </p>

        {auth.user && (
          <>
            <p>
              <strong>Name:</strong> {auth.user.name}
            </p>
            <p>
              <strong>Email:</strong> {auth.user.email}
            </p>
          </>
        )}
      </form>
    </div>
  );
}

export default Register;