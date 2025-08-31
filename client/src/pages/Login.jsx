import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'
import Nav from '../components/Nav'

export default function Login(){
  const [email,setEmail]=useState(''); 
  const [password,setPassword]=useState(''); 
  const [err,setErr]=useState('');
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.user.username);
      localStorage.setItem('userId', data.user.id);
      nav('/chat');
    } catch (e) { 
      setErr(e.response?.data?.message || 'Login failed'); 
    }
  }

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#667eea,#764ba2)",display:"flex",flexDirection:"column"}}>
      <Nav/>
      <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{
          background:"white",
          padding:"40px",
          borderRadius:"15px",
          boxShadow:"0 8px 25px rgba(0,0,0,0.15)",
          width:"100%",
          maxWidth:"400px",
          textAlign:"center"
        }}>
          <h2 style={{marginBottom:"20px",color:"#333",fontFamily:"Segoe UI, sans-serif"}}>🔐 Login</h2>
          <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:"15px"}}>
            <input 
              placeholder="Email" 
              value={email} 
              onChange={e=>setEmail(e.target.value)} 
              style={{
                padding:"12px",
                border:"1px solid #ccc",
                borderRadius:"8px",
                fontSize:"14px",
                outline:"none"
              }}
            />
            <input 
              placeholder="Password" 
              type="password" 
              value={password} 
              onChange={e=>setPassword(e.target.value)} 
              style={{
                padding:"12px",
                border:"1px solid #ccc",
                borderRadius:"8px",
                fontSize:"14px",
                outline:"none"
              }}
            />
            <button 
              type="submit"
              style={{
                background:"linear-gradient(90deg,#667eea,#764ba2)",
                color:"white",
                padding:"12px",
                border:"none",
                borderRadius:"8px",
                fontSize:"15px",
                cursor:"pointer",
                fontWeight:"bold",
                transition:"0.3s"
              }}
              onMouseOver={e=>e.currentTarget.style.opacity="0.9"}
              onMouseOut={e=>e.currentTarget.style.opacity="1"}
            >
              Login
            </button>
            {err && <div style={{color:"red",fontSize:"13px"}}>{err}</div>}
            <div style={{marginTop:"10px",fontSize:"14px"}}>
              New? <Link to="/signup" style={{color:"#667eea",textDecoration:"none",fontWeight:"bold"}}>Signup</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
