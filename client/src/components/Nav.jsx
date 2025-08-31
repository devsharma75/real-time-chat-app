import { Link, useNavigate } from 'react-router-dom';
export default function Nav(){
  const nav = useNavigate();
  const name = localStorage.getItem('username');
  const token = localStorage.getItem('token');
  const logout = () => { localStorage.clear(); nav('/'); }
  return (
    <nav>
      <div className="brand">📩 InstaChat</div>
      <div className="topbar">
        {token ? <div className="small">@{name}</div> : <Link to="/login">Login</Link>}
        {token ? <button className="btn" onClick={logout}>Logout</button> : <Link to="/signup">Signup</Link>}
      </div>
    </nav>
  )
}
