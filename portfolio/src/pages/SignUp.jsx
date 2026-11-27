import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../lib/api";

const SignUp = () => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    error: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value, error: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await signup({
      name: values.name,
      email: values.email,
      password: values.password,
    });

    if (data.error) {
      setValues({ ...values, error: data.error });
    } else {
      navigate("/signin");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 bg-card text-foreground border border-border rounded-lg shadow-md animate-fade-in">
        <h2 className="text-2xl font-bold mb-6 text-center text-glow">
          Sign Up
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-2 rounded-md bg-background text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 py-2 rounded-md bg-background text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <input
            type="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full px-4 py-2 rounded-md bg-background text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <button type="submit" className="cosmic-button w-full mt-2">
            Create Account
          </button>
          {values.error && (
            <p className="text-red-500 text-sm text-center">{values.error}</p>
          )}
        </form>
        <p className="mt-6 text-center text-sm text-foreground/80">
          Already have an account?{" "}
          <Link to="/signin" className="text-primary hover:underline font-medium">
            Sign In
          </Link>
        </p>

        <p className="mt-3 text-center text-sm">
          <Link to="/" className="text-foreground/60 hover:text-primary transition-colors">
            ← Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
