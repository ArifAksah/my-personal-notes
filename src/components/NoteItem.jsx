import React from 'react';
import { showFormattedDate } from '../utils';
// [TAMBAHAN] awal
import NoteActionButton from './NoteActionButton';

function highlightText(text, keyword) {
  if (!keyword) return text;
  const parts = text.split(new RegExp(`(${keyword})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === keyword.toLowerCase()
      ? <mark key={i}>{part}</mark>
      : part
  );
}
// [TAMBAHAN] akhir

// [TAMBAHAN] searchKeyword prop ditambahkan
function NoteItem({ note, onDelete, onArchive, searchKeyword = '' }) {
  return (
    <div className="note-item" data-testid="note-item" data-note-id={note?.id}>
      <div className="note-item__content" data-testid="note-item-content">
        <h3 className="note-item__title" data-testid="note-item-title">
          {/* [TAMBAHAN] awal */}
          {highlightText(note.title, searchKeyword)}
          {/* [TAMBAHAN] akhir */}
        </h3>
        <p className="note-item__date" data-testid="note-item-date">
          {/* [TAMBAHAN] awal */}
          {showFormattedDate(note.createdAt)}
          {/* [TAMBAHAN] akhir */}
        </p>
        <p className="note-item__body" data-testid="note-item-body">
          {/* [TAMBAHAN] awal */}
          {highlightText(note.body, searchKeyword)}
          {/* [TAMBAHAN] akhir */}
        </p>
      </div>
      <div className="note-item__action" data-testid="note-item-action">
        {/* [TAMBAHAN] awal */}
        <NoteActionButton variant="delete" onClick={() => onDelete(note.id)}>
          Delete
        </NoteActionButton>
        <NoteActionButton variant="archive" onClick={() => onArchive(note.id)}>
          {note.archived ? 'Aktifkan' : 'Arsipkan'}
        </NoteActionButton>
        {/* [TAMBAHAN] akhir */}
      </div>
    </div>
  );
}

export default NoteItem;
