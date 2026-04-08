import { useEffect, useState } from 'react';
import { fetchProfile } from '../api.js';
import { getSession } from '../session.js';

function Profile() {
  const session = getSession();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await fetchProfile(session.username);
        setProfile(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadProfile();
  }, [session.username]);

  return (
    <section className="card">
      <h1>Profile</h1>
      <p className="muted">Profile details are fetched from the backend using the stored username.</p>
      {error && <p className="error">{error}</p>}
      {!profile && !error && <p>Loading profile...</p>}
      {profile && (
        <div className="profile-grid">
          <span>User ID</span>
          <strong>{profile.id}</strong>
          <span>Full Name</span>
          <strong>{profile.fullName}</strong>
          <span>Username</span>
          <strong>{profile.username}</strong>
          <span>Email</span>
          <strong>{profile.email}</strong>
        </div>
      )}
    </section>
  );
}

export default Profile;
