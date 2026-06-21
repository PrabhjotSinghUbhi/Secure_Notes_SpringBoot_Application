import PropTypes from 'prop-types';

function formatDate(value) {
  if (!value) {
    return 'Just now';
  }

  return new Date(value).toLocaleString();
}

export default function NoteList({ notes, activeId, onSelect, onDelete }) {
  return (
    <section className="panel notes-panel">
      <div className="panel-header">
        <div>
          <div className="section-kicker">Your Notes</div>
          <h2>{notes.length} note{notes.length === 1 ? '' : 's'}</h2>
        </div>
      </div>

      <div className="notes-list">
        {notes.length === 0 ? (
          <div className="empty-state">
            <h3>No notes found</h3>
            <p>Create a note or change the search text.</p>
          </div>
        ) : null}

        {notes.map((note) => (
          <article key={note.id} className={`note-card ${activeId === note.id ? 'active' : ''}`}>
            <button className="note-card-body" type="button" onClick={() => onSelect(note)}>
              <div className="note-title">{note.title}</div>
              <div className="note-preview">{note.content}</div>
              <div className="note-meta">Updated {formatDate(note.updatedAt)}</div>
            </button>
            <button className="text-danger" type="button" onClick={() => onDelete(note.id)}>
              Delete
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

const noteShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  updatedAt: PropTypes.string
});

NoteList.propTypes = {
  notes: PropTypes.arrayOf(noteShape).isRequired,
  activeId: PropTypes.string,
  onSelect: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
};

NoteList.defaultProps = {
  activeId: ''
};
