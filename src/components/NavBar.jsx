import React, { useContext, useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { auth } from '../firebase/auth';
import { AuthContext } from '../context/UserContext';

const NavBar = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState({email: "", password: ""});
  const { session } = useContext(AuthContext); 

  const openAuth = (mode) => {
    setAuthMode(mode);
    setShowAuth(true);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
        if(authMode === 'login') {
            const loginUser = await signInWithEmailAndPassword(auth, user.email, user.password);
            console.log("User logged in: ", loginUser);
            // setSession(loginUser);
        } else {
            const userData = await createUserWithEmailAndPassword(auth, user.email, user.password);
            console.log("User created: ", userData);
            // setSession(userData);
        }
        setShowAuth(false);
        e.target.reset();
        setUser({email: "", password: ""});
    } catch(error) {
        console.log("Error while user creating: ", error.message);
    }
  }

  const logoutHandler = async () => {
    try {
        await signOut(auth);
        // setSession(null);
        console.log("user logout")
    } catch(error) {
        console.log("Error while logout: ", error.message);
    }
  }

  return (
    <>
      <nav style={{ 
        padding: 'var(--space-4) 0', 
        borderBottom: '1px solid var(--glass-border)',
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'var(--transition-base)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Outfit', color: 'var(--primary)', letterSpacing: '-0.05em' }}>
            FIREBASE<span style={{ color: 'var(--text-main)' }}>FLOW</span>
          </div>
          
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            { session ? 
                (
                    <>
                        <span>{session.auth?.currentUser?.email}</span>
                        <button className="btn btn-primary" style={{ padding: '0.6rem 1.25rem' }} onClick={logoutHandler}>
                            Logout
                        </button>
                    </>
                ): (
                    <>
                        <button className="btn" style={{ background: 'transparent', color: 'var(--text-main)' }} onClick={() => openAuth('login')}>
                        Login
                        </button>
                        <button className="btn btn-primary" style={{ padding: '0.6rem 1.25rem' }} onClick={() => openAuth('signup')}>
                        Get Started
                        </button>
                    </>
                )
            }
          </div>
        </div>
      </nav>

      {showAuth && (
        <div className="overlay" onClick={() => setShowAuth(false)}>
          <div className="modal animate-fade-in" onClick={(e) => e.stopPropagation()} style={{ 
            animationDuration: '0.4s',
            padding: 0,
            overflow: 'hidden',
            border: 'none',
            background: 'var(--bg-card)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            {/* Modal Header with Gradient */}
            <div style={{ 
              background: 'var(--grad-primary)', 
              padding: 'var(--space-8) var(--space-8) var(--space-6)',
              textAlign: 'center',
              color: 'white'
            }}>
              <h2 style={{ fontSize: '2rem', marginBottom: 'var(--space-1)', fontFamily: 'Outfit', fontWeight: 800 }}>
                {authMode === 'login' ? 'Welcome Back' : 'Get Started'}
              </h2>
              <p style={{ opacity: 0.9, fontSize: '0.9rem' }}>
                {authMode === 'login' 
                  ? 'Sign in to manage your posts' 
                  : 'Create an account to start posting'}
              </p>
            </div>

            <div style={{ padding: 'var(--space-8)' }}>
              <form onSubmit={submitHandler}>
                <div className="form-group">
                  <label className="label">Email Address</label>
                  <input 
                    type="email" 
                    className="input" 
                    placeholder="name@example.com" 
                    autoFocus
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                    onChange={(e) => setUser((old) => ({...old, email: e.target.value}))}
                  />
                </div>
                
                <div className="form-group">
                  <label className="label">Password</label>
                  <input 
                    type="password" 
                    className="input" 
                    placeholder="••••••••" 
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                    onChange={(e) => setUser((old) => ({...old, password: e.target.value}))}
                  />
                </div>

                <button className="btn btn-primary" style={{ 
                  width: '100%', 
                  marginTop: 'var(--space-2)', 
                  height: '3.5rem',
                  background: 'var(--grad-primary)',
                  fontSize: '1.1rem'
                }}>
                  {authMode === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              </form>

              <div className="divider" style={{padding: "20px", textAlign: "center"}}>OR</div>

              <button className="btn" style={{ 
                width: '100%', 
                background: '#fff', 
                color: '#0f172a',
                display: 'flex',
                gap: 'var(--space-3)',
                height: '3.5rem',
                border: 'none',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
              }}>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="" style={{ width: '20px' }} />
                <span style={{ fontWeight: 700 }}>Continue with Google</span>
              </button>

              <div style={{ marginTop: 'var(--space-8)', textAlign: 'center', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-dim)' }}>
                  {authMode === 'login' ? "New here? " : "Already have an account? "}
                </span>
                <button 
                  onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: 'var(--primary)', 
                    fontWeight: 700, 
                    cursor: 'pointer',
                    padding: '0 0.25rem',
                    textDecoration: 'underline'
                  }}
                >
                  {authMode === 'login' ? 'Create Account' : 'Sign In'}
                </button>
              </div>
            </div>
            
            <button 
              onClick={() => setShowAuth(false)}
              style={{ 
                position: 'absolute', 
                top: 'var(--space-4)', 
                right: 'var(--space-4)', 
                background: 'rgba(255,255,255,0.1)', 
                border: 'none', 
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem', 
                color: '#fff', 
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default NavBar;