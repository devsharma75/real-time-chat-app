import { useEffect, useState, useRef } from 'react'
import api from '../api'
import Nav from '../components/Nav'
import { io } from 'socket.io-client'

export default function Chat(){
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const socketRef = useRef(null);
  const token = localStorage.getItem('token');
  const myId = localStorage.getItem('userId');
  const myName = localStorage.getItem('username');

  useEffect(() => {
    if (!token) return;
    socketRef.current = io((import.meta.env.VITE_API_BASE || 'http://localhost:5000'), {
      auth: { token }
    });

    socketRef.current.on('connect', () => {
      console.log('socket connected', socketRef.current.id);
    });

    socketRef.current.on('receive_message', (msg) => {
      if ((msg.from === selected?.id) || (msg.to === selected?.id) || (String(msg.from) === String(myId) && String(msg.to) === String(selected?.id))) {
        setMessages(prev => [...prev, msg]);
      }
    });

    return () => {
      socketRef.current?.disconnect();
    }
  }, [token, selected]);

  useEffect(() => {
    if (!token) return;
    const load = async () => {
      try {
        const { data } = await api.get('/users');
        setUsers(data);
      } catch (e) { console.error(e); }
    }
    load();
  }, [token]);

  const selectUser = async (u) => {
    setSelected({ id: u._id, username: u.username });
    setMessages([]);
    try {
      const { data } = await api.get('/messages/with/' + u._id);
      setMessages(data);
    } catch (e) { console.error(e); }
  }

  const send = async () => {
    if (!text.trim() || !selected) return;
    socketRef.current.emit('send_message', { toUserId: selected.id, text });
    setText('');
  }

  if (!token) {
    return (
      <div>
        <Nav/>
        <div style={{maxWidth:900,margin:'40px auto',padding:20}}>
          <div style={{background:'#ffe5e5',padding:'12px',borderRadius:'8px',textAlign:'center',color:'#a00'}}>
            Please login to use chat
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Nav/>
      <div style={{
        display:'flex',
        height:'calc(100vh - 70px)',
        background:'#f5f7fb'
      }}>
        
        {/* Sidebar */}
        <div style={{
          width:'280px',
          borderRight:'1px solid #ddd',
          background:'#fff',
          padding:'15px',
          overflowY:'auto'
        }}>
          <h3 style={{marginBottom:'15px',fontSize:'18px',color:'#444'}}>Messages</h3>
          {users.map(u => (
            <div 
              key={u._id} 
              onClick={() => selectUser(u)} 
              style={{
                display:'flex',
                justifyContent:'space-between',
                alignItems:'center',
                padding:'12px',
                borderRadius:'10px',
                cursor:'pointer',
                marginBottom:'10px',
                background:selected?.id===u._id ? '#eef2ff' : '#fafafa',
                border:selected?.id===u._id ? '1px solid #667eea' : '1px solid #eee',
                transition:'0.2s'
              }}
            >
              <div>
                <div style={{fontWeight:'600',color:'#333'}}>@{u.username}</div>
                <div style={{fontSize:'12px',color:'#777'}}>Tap to open chat</div>
              </div>
              <button style={{
                background:'#667eea',
                color:'#fff',
                border:'none',
                padding:'6px 12px',
                borderRadius:'6px',
                fontSize:'13px',
                cursor:'pointer'
              }}>Chat</button>
            </div>
          ))}
        </div>

        {/* Chatbox */}
        <div style={{
          flex:1,
          display:'flex',
          flexDirection:'column',
          background:'#f9fafc'
        }}>
          
          {/* Chat Header */}
          <div style={{
            padding:'15px',
            borderBottom:'1px solid #ddd',
            background:'#fff'
          }}>
            <h3 style={{margin:0,color:'#333'}}>
              {selected ? '@' + selected.username : 'Select a user to chat'}
            </h3>
            <div style={{fontSize:'12px',color:'#777'}}>Logged in as @{myName}</div>
          </div>

          {/* Messages List */}
          <div style={{
            flex:1,
            padding:'20px',
            overflowY:'auto',
            display:'flex',
            flexDirection:'column',
            gap:'12px'
          }}>
            {messages.map(m => (
              <div 
                key={m._id} 
                style={{
                  alignSelf: String(m.from) === String(myId) ? 'flex-end' : 'flex-start',
                  background: String(m.from) === String(myId) ? '#667eea' : '#e5e7eb',
                  color: String(m.from) === String(myId) ? '#fff' : '#111',
                  padding:'10px 14px',
                  borderRadius:'14px',
                  maxWidth:'70%',
                  boxShadow:'0 2px 5px rgba(0,0,0,0.1)'
                }}
              >
                <div style={{fontSize:'11px',opacity:0.8,marginBottom:'4px'}}>
                  {String(m.from) === String(myId) ? 'You' : selected?.username}
                </div>
                <div style={{fontSize:'15px',marginBottom:'4px'}}>{m.text}</div>
                <div style={{fontSize:'10px',opacity:0.6,textAlign:'right'}}>
                  {new Date(m.createdAt).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}
                </div>
              </div>
            ))}
          </div>

          {/* Input Row */}
          <div style={{
            display:'flex',
            gap:'10px',
            padding:'15px',
            borderTop:'1px solid #ddd',
            background:'#fff'
          }}>
            <input 
              placeholder="Type a message..." 
              value={text} 
              onChange={e=>setText(e.target.value)} 
              onKeyDown={e=>e.key==='Enter'&&send()}
              style={{
                flex:1,
                padding:'12px 15px',
                border:'1px solid #ccc',
                borderRadius:'20px',
                outline:'none',
                fontSize:'14px'
              }}
            />
            <button 
              onClick={send} 
              style={{
                background:'linear-gradient(90deg,#667eea,#764ba2)',
                color:'#fff',
                border:'none',
                padding:'12px 20px',
                borderRadius:'20px',
                cursor:'pointer',
                fontWeight:'600'
              }}
            >Send</button>
          </div>
        </div>
      </div>
    </div>
  )
}
