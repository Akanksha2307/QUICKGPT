import React, { useState } from "react";

const Login = () => {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "login") {
      console.log("Logging in:", { email, password });
    } else {
      console.log("Signing up:", { name, email, password });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow-xl text-sm text-gray-500 border border-gray-200 p-8 py-12 w-80 sm:w-[352px]"
    >
      <p className="text-2xl font-medium text-center">
        <span className="text-purple-700">User</span>{" "}
        {mode === "login" ? "Login" : "Signup"}
      </p>

      {mode === "signup" && (
        <div className="mt-4">
          <label className="block">Name</label>
          <input
            type="text"
            placeholder="type here"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-purple-700"
          />
        </div>
      )}

      <div className="mt-4">
        <label className="block">Email</label>
        <input
          type="email"
          placeholder="type here"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-200 rounded w-full p-2 mt-1 outline-purple-700"
        />
      </div>

      <div className="mt-4">
        <label className="block">Password</label>
        <input
          type="password"
          placeholder="type here"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-200 rounded w-full p-2 mt-1 outline-purple-700"
        />
      </div>

      <p className="mt-4 text-center">
        {mode === "login" ? "Create an account?" : "Already have an account?"}{" "}
        <span
          onClick={() =>
            setMode(mode === "login" ? "signup" : "login")
          }
          className="text--700 cursor-pointer text-purple-700"
        >
          Click here
        </span>
      </p>

      <button
        type="submit"
        className="bg-purple-700 hover:bg-purple-800 transition-all text-white w-full py-2 rounded-md mt-4"
      >
        {mode === "login" ? "Login" : "Signup"}
      </button>
    </form>
  );
};

export default Login;
