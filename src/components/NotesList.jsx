import React from 'react';
import NoteItem from './NoteItem';

// [TAMBAHAN] awal
function groupByMonthYear(notes) {
  return notes.reduce((groups, note) => {
    const date = new Date(note.createdAt);
    const key = date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
    if (!groups[key]) groups[key] = [];
    groups[key].push(note);
    return groups;
  }, {});
}
// [TAMBAHAN] akhir

// [TAMBAHAN] searchKeyword prop ditambahkan
function NotesList({ notes, onDelete, onArchive, searchKeyword = '', dataTestId = 'notes-list' }) {
  // [TAMBAHAN] awal
  const hasNotes = Array.isArray(notes) && notes.length > 0;
  // [TAMBAHAN] akhir

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* [TAMBAHAN] awal */}
        <p className="notes-list__empty-message" data-testid={`${dataTestId}-empty`}>
          Tidak ada catatan.
        </p>
        {/* [TAMBAHAN] akhir */}
      </div>
    );
  }

  // [TAMBAHAN] awal
  const groups = groupByMonthYear(notes);

  return (
    <div className="notes-list notes-list--grouped" data-testid={dataTestId}>
      {Object.entries(groups).map(([label, groupNotes]) => (
        <section key={label} className="notes-group" data-testid={`${label}-group`}>
          <div className="notes-group__header">
            <h3 className="notes-group__title">{label}</h3>
            <span className="notes-group__count" data-testid={`${label}-group-count`}>
              {groupNotes.length} catatan
            </span>
          </div>
          <div className="notes-group__items">
            {groupNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                searchKeyword={searchKeyword}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
  // [TAMBAHAN] akhir
}

export default NotesList;
