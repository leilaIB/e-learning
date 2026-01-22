import React, { useState, useEffect } from 'react';

// ========== PALETTES DE COULEURS ==========
const COLORS = {
  primary: '#6366f1',      // Violet doux
  secondary: '#06b6d4',    // Turquoise
  accent: '#8b5cf6',       // Violet accent
  gradient: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
  text: '#1f2937',
  lightBg: '#f0f9ff'
};

// ========== PAGE ACCUEIL PUBLIQUE (sans login) ==========
function HomePage({ onLoginClick, onViewCourse }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Charger les cours SANS authentification
    fetch('http://localhost:5000/api/courses/public')
      .then(res => res.json())
      .then(data => {
        setCourses(data);
        setLoading(false);
      })
      .catch(() => {
        // Si l'endpoint public n'existe pas encore, afficher des cours fictifs
        setCourses([
          {id: 1, title: 'Introduction à XML', category: 'Développement Web', duration: '20h', description: 'Apprendre les bases de XML, XSLT et XPath'},
          {id: 2, title: 'XSLT Avancé', category: 'Développement Web', duration: '15h', description: 'Transformations XSLT complexes'},
          {id: 3, title: 'React pour débutants', category: 'Frontend', duration: '25h', description: 'Maîtriser React.js et ses composants'}
        ]);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      {/* HEADER PUBLIC */}
      <header style={{ 
        background: 'white', 
        padding: '20px 40px', 
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {/* Logo */}
          <img 
            src="/images/icone1.jpg" 
            alt="XML Academy Logo"
            style={{ 
              width: '50px', 
              height: '50px', 
              borderRadius: '10px',
              objectFit: 'cover',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
            }}
          />
          <h1 style={{ 
            margin: 0, 
            fontSize: '28px', 
            background: COLORS.gradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 'bold'
          }}>
            XML Academy
          </h1>
        </div>
        
        <div style={{ display: 'flex', gap: '15px' }}>
          <button 
            onClick={onLoginClick}
            style={{ 
              padding: '12px 30px', 
              background: 'white',
              color: COLORS.primary,
              border: `2px solid ${COLORS.primary}`,
              borderRadius: '8px', 
              cursor: 'pointer', 
              fontWeight: 'bold',
              fontSize: '16px'
            }}
          >
            Se connecter
          </button>
          
        </div>
      </header>

      {/* HERO SECTION */}
      <div style={{ 
        background: COLORS.lightBg,
        padding: '60px 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1400px',
        margin: '0 auto',
        gap: '60px',
        flexWrap: 'wrap'
      }}>
        {/* Texte à gauche */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2 style={{ 
            fontSize: '42px', 
            color: COLORS.text,
            marginBottom: '20px',
            fontWeight: 'bold'
          }}>
            Apprenez XML, XSLT et XPath
          </h2>
          <p style={{ 
            fontSize: '20px', 
            color: '#6b7280',
            marginBottom: '30px',
            lineHeight: '1.6'
          }}>
            Maîtrisez les technologies XML pour transformer et structurer vos données
          </p>
        </div>

        {/* Image à droite */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', minWidth: '300px' }}>
          <img 
            src="/images/iietd.png" 
            alt="Étudiant XML Academy"
            style={{ 
              width: '100%',
              maxWidth: '650px',
              height: '500px',
              borderRadius: '16px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.15)'
            }}
          />
        </div>
      </div>

      {/* LISTE DES COURS */}
      <div style={{ padding: '60px 40px', maxWidth: '1400px', margin: '0 auto' }}>
        <h3 style={{ 
          fontSize: '32px', 
          color: COLORS.text,
          marginBottom: '40px',
          fontWeight: 'bold'
        }}>
          📚 Cours disponibles
        </h3>

        {loading ? (
          <p style={{ textAlign: 'center', padding: '50px' }}>⏳ Chargement...</p>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '30px' 
          }}>
            {courses.map(course => (
              <div 
                key={course.id}
                style={{ 
                  background: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                }}
              >
                {/* Bannière colorée */}
                  <div style={{ 
                  height: '150px', 
                  background: 'linear-gradient(135deg, #f3f4f6 0%, #d1d5db 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '48px',
                  borderColor: 'black',
                  borderBottom: '2px solid #1a1d21'
                }}>
                  📖
                </div>

                {/* Contenu */}
                <div style={{ padding: '25px' }}>
                  <h4 style={{ 
                    fontSize: '22px', 
                    color: COLORS.text,
                    marginBottom: '15px',
                    fontWeight: 'bold'
                  }}>
                    {course.title}
                  </h4>

                  <div style={{ 
                    display: 'flex', 
                    gap: '15px', 
                    marginBottom: '15px',
                    flexWrap: 'wrap'
                  }}>
                    <span style={{ 
                      padding: '6px 12px',
                      background: COLORS.lightBg,
                      color: COLORS.primary,
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: '600'
                    }}>
                      📂 {course.category}
                    </span>
                    <span style={{ 
                      padding: '6px 12px',
                      background: '#fef3c7',
                      color: '#92400e',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: '600'
                    }}>
                      ⏱️ {course.duration}
                    </span>
                  </div>

                  <p style={{ 
                    color: '#6b7280',
                    fontSize: '15px',
                    lineHeight: '1.6',
                    marginBottom: '20px',
                    minHeight: '48px'
                  }}>
                    {course.description}
                  </p>

                  <button
                    onClick={() => onViewCourse(course.id)}
                    style={{ 
                      width: '100%',
                      padding: '14px',
                      background: COLORS.gradient,
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      fontSize: '16px',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                  >
                    Voir le cours →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer style={{ 
        background: '#1f2937',
        color: 'white',
        padding: '40px',
        textAlign: 'center',
        marginTop: '60px'
      }}>
        <p style={{ margin: 0, fontSize: '16px' }}>
          © 2026 XML Academy - Plateforme e-learning
        </p>
      </footer>
    </div>
  );
}

// ========== PAGE LOGIN ==========
function LoginPage({ onLogin, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (data.success) {
        onLogin(data.user);
      } else {
        setError('Email ou mot de passe incorrect');
      }
    } catch (err) {
      setError('Erreur de connexion au serveur');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: COLORS.lightBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ 
        maxWidth: '450px', 
        width: '100%',
        margin: '20px',
        background: 'white',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
      }}>
        <button 
          onClick={onBack}
          style={{ 
            background: 'none',
            border: 'none',
            color: COLORS.primary,
            fontSize: '16px',
            cursor: 'pointer',
            marginBottom: '20px',
            fontWeight: '600'
          }}
        >
          ← Retour à l'accueil
        </button>

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <img 
            src="/images/icone1.jpg" 
            alt="XML Academy"
            style={{ 
              width: '70px', 
              height: '70px', 
              borderRadius: '15px',
              objectFit: 'cover',
              marginBottom: '20px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
          />
          <h2 style={{ 
            margin: '0 0 10px 0',
            fontSize: '28px',
            color: COLORS.text
          }}>
            {isSignup ? "S'inscrire" : "Se connecter"}
          </h2>
          <p style={{ color: '#6b7280', margin: 0 }}>
            XML Academy
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: COLORS.text }}>
              Email
            </label>
            <input
              type="email"
              placeholder="votre.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ 
                width: '100%', 
                padding: '14px', 
                borderRadius: '8px', 
                border: '2px solid #e5e7eb',
                fontSize: '16px',
                transition: 'border 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = COLORS.primary}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: COLORS.text }}>
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ 
                width: '100%', 
                padding: '14px', 
                borderRadius: '8px', 
                border: '2px solid #e5e7eb',
                fontSize: '16px'
              }}
              onFocus={(e) => e.target.style.borderColor = COLORS.primary}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          {error && (
            <div style={{ 
              padding: '12px',
              background: '#fee',
              border: '1px solid #fcc',
              borderRadius: '6px',
              color: '#c33',
              marginBottom: '20px',
              fontSize: '14px'
            }}>
              {error}
            </div>
          )}

          <button 
            type="submit"
            style={{ 
              width: '100%', 
              padding: '16px',
              background: COLORS.gradient,
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: '20px'
            }}
          >
            {isSignup ? "Créer mon compte" : "Se connecter"}
          </button>
        </form>

        <div style={{ 
          textAlign: 'center',
          padding: '20px',
          background: COLORS.lightBg,
          borderRadius: '8px'
        }}>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '10px' }}>
            <strong>Comptes de test :</strong>
          </p>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: '5px 0' }}>
            📧 leilaibnittou@student.ma | 🔑 123456
          </p>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: '5px 0' }}>
            📧 fatima@student.ma | 🔑 azerty
          </p>
        </div>
      </div>
    </div>
  );
}

// ========== ESPACE ÉTUDIANT (après login) ==========
function StudentDashboard({ user, onLogout }) {
  const [page, setPage] = useState('courses');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courses, setCourses] = useState([]);
  const [courseDetail, setCourseDetail] = useState(null);

  useEffect(() => {
    if (page === 'courses') {
      fetch('http://localhost:5000/api/courses')
        .then(res => res.json())
        .then(data => setCourses(data));
    }
  }, [page]);

  useEffect(() => {
    if (selectedCourse) {
      fetch(`http://localhost:5000/api/course/${selectedCourse}`)
        .then(res => res.json())
        .then(data => setCourseDetail(data));
    }
  }, [selectedCourse]);

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      {/* HEADER CONNECTÉ */}
      <header style={{ 
        background: 'white',
        padding: '15px 40px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img 
            src="/images/icone1.jpg" 
            alt="XML Academy"
            style={{ 
              width: '45px', 
              height: '45px', 
              borderRadius: '8px',
              objectFit: 'cover',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
            }}
          />
          <h1 style={{ 
            margin: 0, 
            fontSize: '24px', 
            background: COLORS.gradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 'bold'
          }}>
            XML Academy
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => { setPage('courses'); setSelectedCourse(null); }}
            style={{ 
              padding: '10px 20px',
              background: page === 'courses' ? COLORS.primary : 'transparent',
              color: page === 'courses' ? 'white' : COLORS.text,
              border: page === 'courses' ? 'none' : '2px solid #e5e7eb',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            📚 Mes Cours
          </button>
          <button 
            onClick={() => { setPage('profile'); setSelectedCourse(null); }}
            style={{ 
              padding: '10px 20px',
              background: page === 'profile' ? COLORS.primary : 'transparent',
              color: page === 'profile' ? 'white' : COLORS.text,
              border: page === 'profile' ? 'none' : '2px solid #e5e7eb',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            👤 Profil
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ 
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: COLORS.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              {user.name.charAt(0)}
            </div>
            <span style={{ fontWeight: '600', color: COLORS.text }}>
              {user.name}
            </span>
          </div>
          <button 
            onClick={onLogout}
            style={{ 
              padding: '10px 20px',
              background: '#dc2626',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            🚪 Déconnexion
          </button>
        </div>
      </header>

      {/* CONTENU */}
      <div style={{ padding: '40px' }}>
        {selectedCourse && courseDetail ? (
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <button 
              onClick={() => setSelectedCourse(null)}
              style={{ 
                padding: '10px 20px',
                background: '#f3f4f6',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                marginBottom: '30px'
              }}
            >
              ← Retour
            </button>
            
            <div style={{ background: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
              <h1 style={{ color: COLORS.primary, marginBottom: '20px' }}>{courseDetail.title}</h1>
              <div style={{ marginBottom: '30px', padding: '20px', background: COLORS.lightBg, borderRadius: '8px' }}>
                <p><strong>📂 Catégorie:</strong> {courseDetail.category}</p>
                <p><strong>👨‍🏫 Professeur:</strong> {courseDetail.author}</p>
                <p><strong>⏱️ Durée:</strong> {courseDetail.duration}</p>
              </div>
              <h3>📝 Description</h3>
              <p style={{ lineHeight: '1.8' }}>{courseDetail.description}</p>
              <h3>📖 Contenu du cours</h3>
              <p style={{ lineHeight: '1.8' }}>{courseDetail.content}</p>
            </div>
          </div>
        ) : page === 'profile' ? (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ background: '#6a83b7', padding: '40px', borderRadius: '12px', color: 'white' }}>
              <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <div style={{ 
                  width: '100px',
                  height: '100px',
                  background: 'white',
                  borderRadius: '50%',
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '48px',
                  fontWeight: 'bold',
                  color: COLORS.primary
                }}>
                  {user.name.charAt(0)}
                </div>
                <h2 style={{ margin: 0, fontSize: '32px' }}>{user.name}</h2>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.2)', padding: '25px', borderRadius: '8px' }}>
                <p><strong style={{color:'black'}}>📧 Email   :</strong> {user.email}</p>
                <p><strong style={{color:'black'}}>🎓 Niveau  :</strong> {user.level}</p>
                <p><strong style={{color:'black'}}>📝 Bio     :</strong> {user.bio}</p>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <h2 style={{ fontSize: '28px', marginBottom: '30px' }}>📚 Mes Cours</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '25px' }}>
              {courses.map(course => (
                <div 
                  key={course.id}
                  style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                >
                  <h3 style={{ color: COLORS.primary }}>{course.title}</h3>
                  <p style={{ color: '#6b7280' }}>📂 {course.category}</p>
                  <p>{course.description}</p>
                  <button 
                    onClick={() => setSelectedCourse(course.id)}
                    style={{ 
                      width: '100%',
                      padding: '12px',
                      background: COLORS.gradient,
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Voir le cours →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ========== APPLICATION PRINCIPALE ==========
export default function App() {
  const [view, setView] = useState('home'); // 'home', 'login', 'dashboard'
  const [user, setUser] = useState(null);
  const [pendingCourseId, setPendingCourseId] = useState(null);

  const handleViewCourse = (courseId) => {
    setPendingCourseId(courseId);
    setView('login');
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setPendingCourseId(null);
    setView('home');
  };

  if (view === 'home') {
    return <HomePage onLoginClick={() => setView('login')} onViewCourse={handleViewCourse} />;
  }

  if (view === 'login') {
    return <LoginPage onLogin={handleLogin} onBack={() => setView('home')} />;
  }

  if (view === 'dashboard' && user) {
    return <StudentDashboard user={user} onLogout={handleLogout} />;
  }

  return null;
}