import PropTypes from 'prop-types';

export default function NoteEditor({ note, saving, onChange, onSave, onClear }) {
  const isEditing = Boolean(note.id);
  let buttonLabel = 'Save note';
  let headingLabel = 'Create a new note';

  if (isEditing) {
    buttonLabel = 'Update note';
    headingLabel = 'Edit note';
  }

  if (saving) {
    buttonLabel = 'Saving...';
  }

  return (
    <section className="panel editor-panel">
      <div className="panel-header">
        <div>
          <div className="section-kicker">Note Editor</div>
          <h2>{headingLabel}</h2>
        </div>
        <button className="secondary-button" type="button" onClick={onClear}>
          Clear
        </button>
      </div>

      <label>
        Title
        <input
          value={note.title}
          onChange={(event) => onChange({ ...note, title: event.target.value })}
          placeholder="Meeting summary"
        />
      </label>

      <label>
        Content
        <textarea
          rows="10"
          value={note.content}
          onChange={(event) => onChange({ ...note, content: event.target.value })}
          placeholder="Write your private note here..."
        />
      </label>

      <button className="primary-button" type="button" onClick={onSave} disabled={saving}>
        {buttonLabel}
      </button>
    </section>
  );
}

NoteEditor.propTypes = {
  note: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired
  }).isRequired,
  saving: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired
};
