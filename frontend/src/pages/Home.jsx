import { useState, useEffect } from 'react';
import api from '../api';

function Home({ user }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editError, setEditError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    api.get('/notes/')
      .then((response) => {
        setNotes(response.data);
      })
      .catch((error) => {
        console.error('Error fetching notes:', error);
      });
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await api.post('/notes/', { title, content });
      setNotes((currentNotes) => [response.data, ...currentNotes]);
      setTitle('');
      setContent('');
    } catch (error) {
      console.error('Error creating note:', error);
      setError('Could not save your note. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEditing = (note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditError('');
  };

  const handleUpdate = async (event, noteId) => {
    event.preventDefault();
    setEditError('');
    setIsSaving(true);
    
    try {
      const response = await api.put(`/notes/${noteId}/`, { title: editTitle, content: editContent });
      setNotes((currentNotes) =>
        currentNotes.map((note) => (note.id === noteId ? response.data : note))
      );
      setEditingId(null);
    } catch (error) {
      console.error('Error updating note:', error);
      setEditError('Could not update your note. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };
    
  const handleDelete = async (noteId) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }
    setDeleteError('');
    setIsSaving(true);
    try {
      await api.delete(`/notes/${noteId}/`);
      setNotes((currentNotes) => currentNotes.filter((note) => note.id !== noteId));
    } catch (error) {
      console.error('Error deleting note:', error);
      setDeleteError('Could not delete your note. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="app-container">
      <h1>Study Notes</h1>
      {user && (
        <form className="note-form" onSubmit={handleSubmit}>
          <h2>Create a note</h2>

          {error && <p role="alert">{error}</p>}

          <div>
            <label htmlFor="note-title">Title:</label>
            <input
              id="note-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="note-content">Content:</label>
            <textarea
              id="note-content"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              required
            />
          </div>

          <button className="button button-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Create note'}
          </button>
        </form>
      )}
      {editError && <p role="alert">{editError}</p>}
      {deleteError && <p role="alert">{deleteError}</p>}

{notes.map((note) => (
  <div key={note.id} className="note-card">
    {editingId === note.id ? (
<form className="note-form" onSubmit={(event) => handleUpdate(event, note.id)}>
        <div>
    <label htmlFor={`edit-title-${note.id}`}>Title:</label>
          <input
      id={`edit-title-${note.id}`}
            type="text"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            required
          />
        </div>

        <div>
    <label htmlFor={`edit-content-${note.id}`}>Content:</label>
          <textarea
      id={`edit-content-${note.id}`}
            value={editContent}
            onChange={(event) => setEditContent(event.target.value)}
            required
          />
        </div>

  <button className="button button-primary" type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save changes'}
        </button>
  <button className="button button-secondary" type="button" onClick={() => setEditingId(null)}>
          Cancel
        </button>
      </form>
    ) : (
      <div>
        <h2>{note.title}</h2>
        <p>{note.content}</p>
        <small>Created by: {note.owner}</small>

        {note.owner === user && (
          <div className="note-actions">
            <button className="button button-secondary" type="button" onClick={() => startEditing(note)}>
              Edit
            </button>
            <button className="button button-danger" type="button" onClick={() => handleDelete(note.id)}>
              Delete
            </button>
          </div>
        )}
      </div>
    )}
  </div>
))}
    </div>
  );
}

export default Home;