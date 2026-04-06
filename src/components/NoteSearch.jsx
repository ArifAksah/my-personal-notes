// [TAMBAHAN] file baru - awal
import React from 'react';

function NoteSearch({ onSearch }) {
  const [keyword, setKeyword] = React.useState('');

  const onChangeHandler = (event) => {
    const value = event.target.value;
    setKeyword(value);
    onSearch(value);
  };

  const onClearHandler = () => {
    setKeyword('');
    onSearch('');
  };

  return (
    <div className="note-search" data-testid="note-search">
      <input
        type="text"
        placeholder="Cari catatan ..."
        value={keyword}
        onChange={onChangeHandler}
        data-testid="note-search-input"
      />
      {keyword && (
        <button
          className="note-search__clear"
          type="button"
          onClick={onClearHandler}
          aria-label="Hapus pencarian"
          data-testid="note-search-clear"
        >
          &times;
        </button>
      )}
    </div>
  );
}

export default NoteSearch;
// [TAMBAHAN] file baru - akhir
