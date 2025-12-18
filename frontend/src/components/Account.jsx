import { Link } from 'react-router-dom'

export default function Account() {
  function handleClick() {
    window.location.href='/editprofile';
  }

  return (
    <div>
      <h1>Account</h1>
      <div>
        <h2>Profile</h2>
        <p>Username: guest</p>
        <button onClick={handleClick}>
          Edit Profile
        </button>
      </div>
      <div>
        <h2>Balance</h2>
        <p>$1000</p>
      </div>
    </div>
  )
}