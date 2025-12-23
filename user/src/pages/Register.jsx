import api from "../api/api";

export default function Register() {
  const submit = async (e) => {
    e.preventDefault();

    await api.post("/auth/register", {
      email: e.target.email.value,
      password: e.target.password.value,
      aadhaar: e.target.aadhaar.value,
    });

    alert("Registration successful. Please login.");
  };

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>
      <input name="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" required />
      <input name="aadhaar" placeholder="Aadhaar Number" required />
      <button type="submit">Register</button>
    </form>
  );
}
