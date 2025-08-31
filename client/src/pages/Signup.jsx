import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'
import Nav from '../components/Nav'

export default function Signup(){
  const [username,setUsername]=useState(''); 
  const [email,setEmail]=useState(''); 
  const [password,setPassword]=useState(''); 
  const [err,setErr]=useState('');
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/signup', { username, email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.user.username);
      localStorage.setItem('userId', data.user.id);
      nav('/chat');
    } catch (e) { 
      setErr(e.response?.data?.message || 'Signup failed'); 
    }
  }

  return (
    <div>
      <Nav/>
      <div style={{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        minHeight:'100vh',
        background:'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding:'20px'
      }}>
        <div style={{
          width:'100%',
          maxWidth:'420px',
          background:'#fff',
          padding:'35px',
          borderRadius:'20px',
          boxShadow:'0 8px 20px rgba(0,0,0,0.2)',
          textAlign:'center'
        }}>
          <h2 style={{marginBottom:'20px',color:'#333',fontFamily:'Arial',fontWeight:'bold'}}>Create Account</h2>
          <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:'15px'}}>
            <input 
              placeholder="Username" 
              value={username} 
              onChange={e=>setUsername(e.target.value)}
              style={{
                padding:'12px 15px',
                borderRadius:'8px',
                border:'1px solid #ccc',
                fontSize:'14px',
                outline:'none',
                transition:'0.3s',
              }}
            />
            <input 
              placeholder="Email" 
              value={email} 
              onChange={e=>setEmail(e.target.value)}
              style={{
                padding:'12px 15px',
                borderRadius:'8px',
                border:'1px solid #ccc',
                fontSize:'14px',
                outline:'none',
              }}
            />
            <input 
              placeholder="Password" 
              type="password" 
              value={password} 
              onChange={e=>setPassword(e.target.value)}
              style={{
                padding:'12px 15px',
                borderRadius:'8px',
                border:'1px solid #ccc',
                fontSize:'14px',
                outline:'none',
              }}
            />
            <button 
              type="submit"
              style={{
                background:'linear-gradient(90deg,#667eea,#764ba2)',
                color:'#fff',
                border:'none',
                padding:'12px',
                borderRadius:'8px',
                fontSize:'15px',
                fontWeight:'bold',
                cursor:'pointer',
                transition:'0.3s',
              }}
              onMouseOver={e=>e.currentTarget.style.opacity="0.9"}
              onMouseOut={e=>e.currentTarget.style.opacity="1"}
            >
              Signup
            </button>
            {err && (
              <div style={{color:'red',fontSize:'13px'}}>{err}</div>
            )}
            <div style={{marginTop:'10px',fontSize:'13px',color:'#555'}}>
              Already have an account? <Link to="/login" style={{color:'#667eea',fontWeight:'bold',textDecoration:'none'}}>Login</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
