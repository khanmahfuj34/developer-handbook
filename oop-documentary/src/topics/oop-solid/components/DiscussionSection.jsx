import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';

export function DiscussionSection() {
  const { lang, activePart, discussionNotes, updateDiscussionNote, t } = useApp();
  const [openNotes, setOpenNotes] = useState({});

  if (!activePart.discussionQuestions) {
    return null;
  }

  const toggleNote = (key) => {
    setOpenNotes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="discussion-questions" className="summary-section">
      <div className="section-heading-row">
        <div>
          <h2 className="section-heading">
            <MessageSquare size={20} style={{ color: 'var(--accent-amber)' }} />
            <span>{activePart.discussionHeading[lang]}</span>
          </h2>
          <p className="section-subheading">{t.discussionSub}</p>
        </div>
      </div>

      <div className="discussion-grid">
        {activePart.discussionQuestions[lang].map((question, idx) => {
          const key = `${activePart.id}-q-${idx}`;
          const noteValue = discussionNotes[key] || '';
          const isOpen = Boolean(openNotes[key] || noteValue.length > 0);
          return (
            <div key={key} className="discussion-card">
              <div className="discussion-top">
                <span className="discussion-num">{idx + 1}</span>
                <p className="discussion-q">{question}</p>
                <button
                  type="button"
                  className="note-toggle-btn"
                  onClick={() => toggleNote(key)}
                >
                  {isOpen ? t.hideNoteBtn : t.writeNoteBtn}
                </button>
              </div>

              {isOpen && (
                <textarea
                  className="discussion-note-input"
                  value={noteValue}
                  onChange={(e) => updateDiscussionNote(key, e.target.value)}
                  placeholder={t.yourNotePlaceholder}
                  aria-label={`${t.questionBadgePrefix} ${idx + 1}`}
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
