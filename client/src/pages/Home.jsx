import Nav from '../components/Nav'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div style={{
      fontFamily: 'Segoe UI, sans-serif',
      minHeight: '100vh',
      margin: 0,
      backgroundImage: 'url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      color: '#fff'
    }}>
      {/* Navbar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 50px',
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(6px)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <h2 style={{color: '#4facfe', margin: 0}}>💬 InstaChat</h2>
        <div style={{display: 'flex', gap: '20px'}}>
          <Link to="/" style={{color: '#fff', textDecoration: 'none', fontWeight: 500}}>Home</Link>
          <Link to="/login" style={{color: '#fff', textDecoration: 'none', fontWeight: 500}}>Login</Link>
          <Link to="/signup" style={{color: '#fff', textDecoration: 'none', fontWeight: 500}}>Signup</Link>
          <Link to="/chat" style={{color: '#fff', textDecoration: 'none', fontWeight: 500}}>Chat</Link>
        </div>
      </div>

      {/* Hero Section */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '60px 20px'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.12)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '50px',
          maxWidth: '800px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.3)'
        }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
            Connect. Chat. <span style={{color:'#4facfe'}}>Instantly.</span>
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#e0f2fe' }}>
            Experience real-time private conversations with a modern UI.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
            <Link 
              to="/signup"
              style={btnStyle('#4facfe', '#00f2fe')}
            >
              Create Account
            </Link>
            <Link 
              to="/login"
              style={btnStyle('#43e97b', '#38f9d7')}
            >
              Login
            </Link>
            <Link 
              to="/chat"
              style={btnStyle('#ff512f', '#dd2476')}
            >
              Open Chat
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{padding: '60px 20px', background: 'rgba(0,0,0,0.6)'}}>
        <h2 style={{textAlign: 'center', marginBottom: '40px'}}>🔥 Why Choose InstaChat?</h2>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          flexWrap: 'wrap'
        }}>
          {[
            {title: "Real-time Messaging", desc: "Send and receive messages instantly with socket.io."},
            {title: "Secure & Private", desc: "Your chats are safe with JWT authentication."},
            {title: "Modern UI", desc: "Beautiful design with a sleek, glassy interface."}
          ].map((f, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '15px',
              padding: '30px',
              maxWidth: '250px',
              textAlign: 'center',
              boxShadow: '0 6px 20px rgba(0,0,0,0.3)'
            }}>
              <h3 style={{marginBottom: '10px', color: '#4facfe'}}>{f.title}</h3>
              <p style={{color:'#dbeafe'}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{padding: '60px 20px'}}>
        <h2 style={{textAlign: 'center', marginBottom: '40px'}}>⭐ User Reviews</h2>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          flexWrap: 'wrap'
        }}>
          {[
            {name: "Ravi", msg: "Best chat app I’ve used. Super fast!"},
            {name: "Simran", msg: "Love the design, feels so modern."},
            {name: "Aman", msg: "Private messaging works flawlessly."}
          ].map((r, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '15px',
              padding: '20px',
              maxWidth: '250px',
              textAlign: 'center',
              fontStyle: 'italic',
              boxShadow: '0 6px 20px rgba(0,0,0,0.3)'
            }}>
              <p>"{r.msg}"</p>
              <strong>- {r.name}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        background: 'rgba(0,0,0,0.8)',
        padding: '20px',
        textAlign: 'center',
        fontSize: '14px',
        color: '#bbb'
      }}>
        © {new Date().getFullYear()} InstaChat | Built with ❤️ by Dev
      </div>
    </div>
  )
}

// 🔹 Button Style Helper
function btnStyle(color1, color2) {
  return {
    background: `linear-gradient(90deg, ${color1}, ${color2})`,
    color: '#fff',
    padding: '12px 28px',
    borderRadius: '30px',
    textDecoration: 'none',
    fontWeight: 'bold',
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
    transition: 'all 0.3s',
    display: 'inline-block'
  }
}
