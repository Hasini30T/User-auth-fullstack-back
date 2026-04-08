import { getSession } from '../session.js';

function Home() {
  const user = getSession();

  return (
    <section className="card">
      <h1>Home</h1>
      <p>Welcome, <strong>{user.username}</strong>.</p>
      <p className="muted">This page is visible only when a logged-in user exists in localStorage.</p>
    </section>
  );
}

export default Home;
