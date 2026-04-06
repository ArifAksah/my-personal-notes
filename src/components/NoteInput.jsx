import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: '',
      // [TAMBAHAN] awal
      error: '',
      // [TAMBAHAN] akhir
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    // [TAMBAHAN] awal
    const value = event.target.value.slice(0, 50);
    this.setState({ title: value });
    // [TAMBAHAN] akhir
  }

  onBodyChangeEventHandler(event) {
    // [TAMBAHAN] awal
    this.setState({ body: event.target.value });
    // [TAMBAHAN] akhir
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    // [TAMBAHAN] awal
    const { title, body } = this.state;

    if (body.trim().length < 10) {
      this.setState({ error: 'Isi catatan minimal 10 karakter.' });
      return;
    }

    this.props.addNote({ title, body });
    this.setState({ title: '', body: '', error: '' });
    // [TAMBAHAN] akhir
  }

  render() {
    const { title, body, error } = this.state;
    // [TAMBAHAN] awal
    const remainingChars = 50 - title.length;
    // [TAMBAHAN] akhir

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {/* [TAMBAHAN] awal */}
        {(error || (body.length > 0 && body.length < 10)) && (
          <p className="note-input__feedback note-input__feedback--error" data-testid="note-input-error">
            {error || 'Isi catatan minimal harus 10 karakter.'}
          </p>
        )}
        {/* [TAMBAHAN] akhir */}

        <form onSubmit={this.onSubmitEventHandler} data-testid="note-input-form">
          {/* [TAMBAHAN] awal */}
          <p
            className={`note-input__title__char-limit${remainingChars < 10 ? ' note-input__title__char-limit--warn' : ''}`}
            data-testid="note-input-title-remaining"
          >
            Sisa karakter: {remainingChars}
          </p>
          {/* [TAMBAHAN] akhir */}
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;
