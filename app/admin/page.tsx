'use client';

import { useState, useEffect } from 'react';
import styles from './admin.module.css';
import Image from 'next/image';

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [content, setContent] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'content' | 'requests'>('dashboard');
  const [activePage, setActivePage] = useState<'home' | 'about' | 'contact' | 'gallery' | null>(null);
  const [saving, setSaving] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/auth')
      .then(res => {
        if (res.ok) {
          setAuthenticated(true);
          loadContent();
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#content-')) {
        setActiveTab('content');
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setActivePage(hash.replace('#content-', '') as any);
      } else if (hash === '#content') {
        setActiveTab('content');
        setActivePage(null);
      } else if (hash === '#requests') {
        setActiveTab('requests');
        setActivePage(null);
      } else if (hash === '#dashboard' || hash === '') {
        setActiveTab('dashboard');
        setActivePage(null);
      }
    };

    window.addEventListener('hashchange', handleHash);
    handleHash(); // process initial hash
    return () => window.removeEventListener('hashchange', handleHash);
  }, [authenticated]);

  const navigateTo = (tab: 'dashboard' | 'content' | 'requests', page: string | null = null) => {
    let hash = `#${tab}`;
    if (tab === 'content' && page) {
      hash += `-${page}`;
    }
    window.history.pushState(null, '', hash);
    
    // Also trigger state update immediately so it feels instant
    setActiveTab(tab);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setActivePage(page as any);
  };

  async function loadContent() {
    try {
      const res = await fetch('/api/content');
      const data = await res.json();
      setContent(data);
      
      const reqRes = await fetch('/api/requests');
      if (reqRes.ok) {
        const reqData = await reqRes.json();
        setRequests(reqData);
      }
    } catch (err) {
      console.error('Failed to load data', err);
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (res.ok) {
        setAuthenticated(true);
        loadContent();
      } else {
        setError('Invalid credentials');
      }
    } catch {
      setError('An error occurred');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setContent(null);
    setRequests([]);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content)
      });
      if (!res.ok) throw new Error('Failed to save');
      alert('Content saved successfully!');
    } catch {
      alert('Error saving content.');
    }
    setSaving(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, pathCallback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        pathCallback(data.path);
      } else {
        alert('Upload failed: ' + data.error);
      }
    } catch {
      alert('Upload error');
    }
  };

  if (loading) return <div className={styles.container}>Loading...</div>;

  if (!authenticated) {
    return (
      <div className={styles.container}>
        <div className={styles.loginBox}>
          <h2>Admin Login</h2>
          <form onSubmit={handleLogin} className={styles.form}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className={styles.input}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={styles.input}
              required
            />
            {error && <p className={styles.error}>{error}</p>}
            <button type="submit" className={styles.btn}>Login</button>
          </form>
        </div>
      </div>
    );
  }

  if (!content) return <div className={styles.container}>Loading data...</div>;

  return (
    <div className={styles.adminDashboard}>
      <header className={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <h1>Felicet Admin</h1>
          <div className={styles.tabs}>
            <button className={activeTab === 'dashboard' ? styles.tabActive : styles.tab} onClick={() => navigateTo('dashboard')}>Dashboard</button>
            <button className={activeTab === 'content' ? styles.tabActive : styles.tab} onClick={() => navigateTo('content', null)}>Website Content</button>
            <button className={activeTab === 'requests' ? styles.tabActive : styles.tab} onClick={() => navigateTo('requests')}>Requests</button>
          </div>
        </div>
        <div className={styles.actions}>
          {activeTab === 'content' && activePage && (
            <button onClick={handleSave} className={styles.btnPrimary} disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          )}
          <button onClick={handleLogout} className={styles.btnSecondary}>Logout</button>
        </div>
      </header>

      <main className={styles.main}>
        {activeTab === 'dashboard' && (
          <div className={styles.dashboardGrid}>
            <div className={styles.statCard} onClick={() => navigateTo('requests')}>
              <h3>Total Requests</h3>
              <p className={styles.statNumber}>{requests.length}</p>
              <span className={styles.statLink}>View Requests →</span>
            </div>
            <div className={styles.statCard} onClick={() => navigateTo('content', null)}>
              <h3>Website Content</h3>
              <p className={styles.statNumber}>Active</p>
              <span className={styles.statLink}>Manage Pages →</span>
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className={styles.requestsContainer}>
            <h2>Contact Form Submissions</h2>
            {requests.length === 0 ? <p>No requests yet.</p> : (
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Name</th>
                      <th>Company</th>
                      <th>Email</th>
                      <th>Service</th>
                      <th>Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {requests.map((req: any) => (
                      <tr key={req.id}>
                        <td>{new Date(req.date).toLocaleDateString()}</td>
                        <td>{req.fullName}</td>
                        <td>{req.company}</td>
                        <td><a href={`mailto:${req.email}`}>{req.email}</a><br/>{req.phone}</td>
                        <td>{req.service}</td>
                        <td style={{ maxWidth: '300px' }}>{req.brief}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'content' && (
          <div className={styles.contentEditor}>
            {activePage === null ? (
              <>
                <h2>Select a Page to Edit</h2>
                <div className={styles.dashboardGrid} style={{ marginTop: '2rem' }}>
                  <div className={styles.statCard} onClick={() => navigateTo('content', 'home')}>
                    <h3>Home Page</h3>
                    <p style={{ color: '#666', marginTop: '0.5rem' }}>Edit the main landing page content, including hero, businesses, and featured projects.</p>
                  </div>
                  <div className={styles.statCard} onClick={() => navigateTo('content', 'about')}>
                    <h3>About Us</h3>
                    <p style={{ color: '#666', marginTop: '0.5rem' }}>Edit the company overview, timeline, values, and team details.</p>
                  </div>
                  <div className={styles.statCard} onClick={() => navigateTo('content', 'contact')}>
                    <h3>Contact Us</h3>
                    <p style={{ color: '#666', marginTop: '0.5rem' }}>Edit the contact page hero and office details.</p>
                  </div>
                  <div className={styles.statCard} onClick={() => navigateTo('content', 'gallery')}>
                    <h3>Gallery</h3>
                    <p style={{ color: '#666', marginTop: '0.5rem' }}>Edit the magazine gallery images and titles.</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <button 
                  type="button"
                  onClick={() => navigateTo('content', null)} 
                  className={styles.btnSecondary} 
                  style={{ marginBottom: '2rem' }}
                >
                  ← Back to Pages
                </button>
                
                {activePage === 'home' && (
                  <>
                    {/* HERO SECTION */}
                    <section className={styles.section}>
                      <h2>Hero Section</h2>
                      <div className={styles.formGroup}>
                        <label>Label</label>
                        <input
                          value={content.hero.label}
                          onChange={e => setContent({ ...content, hero: { ...content.hero, label: e.target.value } })}
                          className={styles.input}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Title</label>
                        <input
                          value={content.hero.title}
                          onChange={e => setContent({ ...content, hero: { ...content.hero, title: e.target.value } })}
                          className={styles.input}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Subtitle</label>
                        <textarea
                          value={content.hero.sub}
                          onChange={e => setContent({ ...content, hero: { ...content.hero, sub: e.target.value } })}
                          className={styles.input}
                        />
                      </div>
                    </section>

                    {/* BUSINESSES SECTION */}
                    <section className={styles.section}>
                      <h2>Businesses</h2>
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {content.businesses.map((biz: any, i: number) => (
                        <div key={i} className={styles.card}>
                          <div className={styles.cardHeader}>
                            <h3>Business {i + 1}</h3>
                            <button 
                              className={styles.btnDanger}
                              onClick={() => {
                                const newBiz = [...content.businesses];
                                newBiz.splice(i, 1);
                                setContent({ ...content, businesses: newBiz });
                              }}
                            >
                              Delete
                            </button>
                          </div>
                          <div className={styles.formGroup}>
                            <label>Title</label>
                            <input
                              value={biz.title}
                              onChange={e => {
                                const newBiz = [...content.businesses];
                                newBiz[i].title = e.target.value;
                                setContent({ ...content, businesses: newBiz });
                              }}
                              className={styles.input}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label>Description</label>
                            <textarea
                              value={biz.desc}
                              onChange={e => {
                                const newBiz = [...content.businesses];
                                newBiz[i].desc = e.target.value;
                                setContent({ ...content, businesses: newBiz });
                              }}
                              className={styles.input}
                            />
                          </div>
                        </div>
                      ))}
                      <button 
                        className={styles.btnOutline}
                        onClick={() => {
                          setContent({
                            ...content,
                            businesses: [
                              ...content.businesses,
                              { title: 'New Business', desc: '', icon: '🏢', href: '#', tagline: '', accent: '#E86C2C', accentRgb: '232,108,44' }
                            ]
                          });
                        }}
                      >
                        + Add Business
                      </button>
                    </section>

                    {/* FEATURED PROJECTS SECTION */}
                    <section className={styles.section}>
                      <h2>Featured Projects</h2>
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {content.featuredProjects.map((proj: any, i: number) => (
                        <div key={i} className={styles.card}>
                          <div className={styles.cardHeader}>
                            <h3>Project {i + 1}</h3>
                            <button 
                              className={styles.btnDanger}
                              onClick={() => {
                                const newProj = [...content.featuredProjects];
                                newProj.splice(i, 1);
                                setContent({ ...content, featuredProjects: newProj });
                              }}
                            >
                              Delete
                            </button>
                          </div>
                          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                              <div className={styles.formGroup}>
                                <label>Title</label>
                                <input
                                  value={proj.title}
                                  onChange={e => {
                                    const newProj = [...content.featuredProjects];
                                    newProj[i].title = e.target.value;
                                    setContent({ ...content, featuredProjects: newProj });
                                  }}
                                  className={styles.input}
                                />
                              </div>
                              <div className={styles.formGroup}>
                                <label>Location</label>
                                <input
                                  value={proj.location}
                                  onChange={e => {
                                    const newProj = [...content.featuredProjects];
                                    newProj[i].location = e.target.value;
                                    setContent({ ...content, featuredProjects: newProj });
                                  }}
                                  className={styles.input}
                                />
                              </div>
                              <div className={styles.formGroup}>
                                <label>{proj.img ? 'Replace Image' : 'Upload Image'}</label>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={e => handleImageUpload(e, (url) => {
                                    const newProj = [...content.featuredProjects];
                                    newProj[i].img = url;
                                    setContent({ ...content, featuredProjects: newProj });
                                  })}
                                  className={styles.input}
                                />
                              </div>
                            </div>
                            {proj.img && (
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
                                <Image src={proj.img} alt="Preview" width={150} height={100} style={{ objectFit: 'cover', borderRadius: '4px' }} />
                                <button 
                                  className={styles.btnDanger} 
                                  style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
                                  onClick={() => {
                                    const newProj = [...content.featuredProjects];
                                    newProj[i].img = '';
                                    setContent({ ...content, featuredProjects: newProj });
                                  }}
                                >
                                  Remove Image
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                      <button 
                        className={styles.btnOutline}
                        onClick={() => {
                          setContent({
                            ...content,
                            featuredProjects: [
                              ...content.featuredProjects,
                              { title: 'New Project', location: '', sector: 'Construction', img: '' }
                            ]
                          });
                        }}
                      >
                        + Add Project
                      </button>
                    </section>
                  </>
                )}

                {activePage === 'about' && content.aboutUs && (
                  <>
                    <section className={styles.section}>
                      <h2>Team Members</h2>
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {content.aboutUs.teamMembers.map((member: any, i: number) => (
                        <div key={i} className={styles.card}>
                          <div className={styles.cardHeader}>
                            <h3>Team Member {i + 1}</h3>
                            <button 
                              className={styles.btnDanger}
                              onClick={() => {
                                const newTeam = [...content.aboutUs.teamMembers];
                                newTeam.splice(i, 1);
                                setContent({ ...content, aboutUs: { ...content.aboutUs, teamMembers: newTeam } });
                              }}
                            >
                              Delete
                            </button>
                          </div>
                          <div className={styles.formGroup}>
                            <label>Name</label>
                            <input
                              value={member.name}
                              onChange={e => {
                                const newTeam = [...content.aboutUs.teamMembers];
                                newTeam[i].name = e.target.value;
                                setContent({ ...content, aboutUs: { ...content.aboutUs, teamMembers: newTeam } });
                              }}
                              className={styles.input}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label>Title</label>
                            <input
                              value={member.title}
                              onChange={e => {
                                const newTeam = [...content.aboutUs.teamMembers];
                                newTeam[i].title = e.target.value;
                                setContent({ ...content, aboutUs: { ...content.aboutUs, teamMembers: newTeam } });
                              }}
                              className={styles.input}
                            />
                          </div>
                        </div>
                      ))}
                      <button 
                        className={styles.btnOutline}
                        onClick={() => {
                          setContent({
                            ...content,
                            aboutUs: {
                              ...content.aboutUs,
                              teamMembers: [
                                ...content.aboutUs.teamMembers,
                                { name: 'New Member', title: 'Role', initials: 'NM', color: '#4F8EF7' }
                              ]
                            }
                          });
                        }}
                      >
                        + Add Team Member
                      </button>
                    </section>
                  </>
                )}

                {activePage === 'gallery' && content.gallery && (
                  <>
                    <section className={styles.section}>
                      <h2>Gallery Images</h2>
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {content.gallery.items.map((item: any, i: number) => (
                        <div key={i} className={styles.card}>
                          <div className={styles.cardHeader}>
                            <h3>Image {i + 1}</h3>
                            <button 
                              className={styles.btnDanger}
                              onClick={() => {
                                const newGallery = [...content.gallery.items];
                                newGallery.splice(i, 1);
                                setContent({ ...content, gallery: { ...content.gallery, items: newGallery } });
                              }}
                            >
                              Delete
                            </button>
                          </div>
                          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                              <div className={styles.formGroup}>
                                <label>Title</label>
                                <input
                                  value={item.title}
                                  onChange={e => {
                                    const newGallery = [...content.gallery.items];
                                    newGallery[i].title = e.target.value;
                                    setContent({ ...content, gallery: { ...content.gallery, items: newGallery } });
                                  }}
                                  className={styles.input}
                                />
                              </div>
                              <div className={styles.formGroup}>
                                <label>{item.img ? 'Replace Image' : 'Upload Image'}</label>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={e => handleImageUpload(e, (url) => {
                                    const newGallery = [...content.gallery.items];
                                    newGallery[i].img = url;
                                    setContent({ ...content, gallery: { ...content.gallery, items: newGallery } });
                                  })}
                                  className={styles.input}
                                />
                              </div>
                            </div>
                            {item.img && (
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
                                <Image src={item.img} alt="Preview" width={150} height={100} style={{ objectFit: 'cover', borderRadius: '4px' }} />
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                      <button 
                        className={styles.btnOutline}
                        onClick={() => {
                          setContent({
                            ...content,
                            gallery: {
                              ...content.gallery,
                              items: [
                                ...content.gallery.items,
                                { title: 'New Image', img: '' }
                              ]
                            }
                          });
                        }}
                      >
                        + Add Image
                      </button>
                    </section>
                  </>
                )}

                {activePage === 'contact' && content.contact && (
                  <>
                    <section className={styles.section}>
                      <h2>Offices</h2>
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {content.contact.offices.map((office: any, i: number) => (
                        <div key={i} className={styles.card}>
                          <div className={styles.cardHeader}>
                            <h3>{office.city || 'New Office'}</h3>
                            <button 
                              className={styles.btnDanger}
                              onClick={() => {
                                const newOffices = [...content.contact.offices];
                                newOffices.splice(i, 1);
                                setContent({ ...content, contact: { ...content.contact, offices: newOffices } });
                              }}
                            >
                              Delete
                            </button>
                          </div>
                          <div className={styles.formGroup}>
                            <label>City Name</label>
                            <input
                              value={office.city}
                              onChange={e => {
                                const newOffices = [...content.contact.offices];
                                newOffices[i].city = e.target.value;
                                setContent({ ...content, contact: { ...content.contact, offices: newOffices } });
                              }}
                              className={styles.input}
                            />
                          </div>
                        </div>
                      ))}
                      <button 
                        className={styles.btnOutline}
                        onClick={() => {
                          setContent({
                            ...content,
                            contact: {
                              ...content.contact,
                              offices: [
                                ...content.contact.offices,
                                { city: 'New Location', badge: '', icon: '🏢', details: [] }
                              ]
                            }
                          });
                        }}
                      >
                        + Add Office
                      </button>
                    </section>
                  </>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
