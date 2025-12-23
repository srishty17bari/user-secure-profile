import api from "../api/api";

export default function Login() {
  const submit = async (e) => {
    e.preventDefault();

    const res = await api.post("/auth/login", {
      email: e.target.email.value,
      password: e.target.password.value,
    });

    localStorage.setItem("token", res.data.token);
    window.location.href = "/dashboard";
  };

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      <input name="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" required />
      <button type="submit">Login</button>
    </form>
  );
}
