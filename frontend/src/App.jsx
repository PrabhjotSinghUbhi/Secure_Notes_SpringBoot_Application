import { useEffect, useState } from 'react';

import { api } from './lib/api';
import AuthCard from './components/AuthCard';
import NoteEditor from './components/NoteEditor';
import NoteList from './components/NoteList';

const emptyNote = { id: '', title: '', content: '' };

function readStoredAuth() {
  const token = localStorage.getItem('secure-notes-token');
  const userJson = localStorage.getItem('secure-notes-user');

  if (!token || !userJson) {
    return { token: '', user: null };
  }

  try {
    return { token, user: JSON.parse(userJson) };
  } catch {
    return { token: '', user: null };
  }
}

export default function App() {
  const [{ token, user }, setAuth] = useState(readStoredAuth);
  const [mode, setMode] = useState('login');
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [editor, setEditor] = useState(emptyNote);
  const [authLoading, setAuthLoading] = useState(false);
  const [noteLoading, setNoteLoading] = useState(false);
  const [appError, setAppError] = useState('');

  async function loadNotes(currentToken, currentSearch = search) {
    const data = await api.listNotes(currentToken, currentSearch);
    setNotes(data);
  }

  useEffect(() => {
    if (!token) {
      setNotes([]);
      setEditor(emptyNote);
      return;
    }

    loadNotes(token).catch((error) => {
      setAppError(error.message);
      handleLogout();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (!token) {
      return;
    }

    const timer = setTimeout(() => {
      loadNotes(token, search).catch((error) => setAppError(error.message));
    }, 200);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function saveAuth(nextAuth) {
    localStorage.setItem('secure-notes-token', nextAuth.token);
    localStorage.setItem('secure-notes-user', JSON.stringify({ username: nextAuth.username, roles: nextAuth.roles }));
    setAuth({ token: nextAuth.token, user: { username: nextAuth.username, roles: nextAuth.roles } });
  }

  async function handleAuthSubmit(form) {
    setAuthLoading(true);
    setAppError('');
    try {
      const nextAuth = mode === 'login' ? await api.login(form) : await api.register(form);
      saveAuth(nextAuth);
      setMode('login');
      setSearch('');
      setEditor(emptyNote);
      await loadNotes(nextAuth.token, '');
    } catch (error) {
      setAppError(error.message);
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSaveNote() {
    if (!editor.title.trim() || !editor.content.trim()) {
      setAppError('Title and content are required.');
      return;
    }

    setNoteLoading(true);
    setAppError('');
    try {
      const payload = { title: editor.title, content: editor.content };
      if (editor.id) {
        await api.updateNote(token, editor.id, payload);
      } else {
        await api.createNote(token, payload);
      }

      await loadNotes(token, search);
      setEditor(emptyNote);
    } catch (error) {
      setAppError(error.message);
    } finally {
      setNoteLoading(false);
    }
  }

  async function handleDeleteNote(id) {
    const confirmDelete = globalThis.confirm('Delete this note?');
    if (!confirmDelete) {
      return;
    }

    setAppError('');
    try {
      await api.deleteNote(token, id);
      if (editor.id === id) {
        setEditor(emptyNote);
      }
      await loadNotes(token, search);
    } catch (error) {
      setAppError(error.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem('secure-notes-token');
    localStorage.removeItem('secure-notes-user');
    setAuth({ token: '', user: null });
    setNotes([]);
    setEditor(emptyNote);
    setSearch('');
    setAppError('');
  }

  if (!token) {
    return (
      <main className="auth-shell">
        <AuthCard
          mode={mode}
          loading={authLoading}
          error={appError}
          onSubmit={handleAuthSubmit}
          onModeChange={setMode}
        />
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="topbar panel">
        <div>
          <div className="section-kicker">Secure Notes Dashboard</div>
          <h1>Welcome, {user?.username || 'user'}</h1>
          <p className="muted">Notes are filtered by ownership. Admin users also get a separate role-check example on the backend.</p>
        </div>
        <div className="topbar-actions">
          <button className="secondary-button" type="button" onClick={() => setEditor(emptyNote)}>
            New note
          </button>
          <button className="secondary-button" type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {appError ? <div className="alert alert-wide">{appError}</div> : null}

      <section className="panel search-panel">
        <label>
          Search notes
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title or content" />
        </label>
      </section>

      <section className="dashboard-grid">
        <NoteList
          notes={notes}
          activeId={editor.id}
          onSelect={(note) => setEditor({ id: note.id, title: note.title, content: note.content })}
          onDelete={handleDeleteNote}
        />

        <NoteEditor
          note={editor}
          saving={noteLoading}
          onChange={setEditor}
          onSave={handleSaveNote}
          onClear={() => setEditor(emptyNote)}
        />
      </section>
    </main>
  );
}
