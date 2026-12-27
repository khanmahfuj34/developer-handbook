import React from 'react';
import { PartHero } from './PartHero.jsx';
import { TopicSection } from './TopicSection.jsx';
import { QuickRevision } from './QuickRevision.jsx';
import { ReferenceSummarySection } from './ReferenceSummarySection.jsx';
import { SelfCheckSection } from './SelfCheckSection.jsx';
import { DiscussionSection } from './DiscussionSection.jsx';

export function OopPartView({
  activePart,
  expandedTopics,
  allExpanded,
  onExpandAll,
  onCollapseAll,
  onToggleTopic,
  mobileToc,
}) {
  return (
    <>
      <PartHero
        allExpanded={allExpanded}
        onExpandAll={onExpandAll}
        onCollapseAll={onCollapseAll}
      />

      {mobileToc}

      <section className="topics-stack" aria-label="Topics">
        {activePart.topics.map((topic) => (
          <TopicSection
            key={topic.id}
            topic={topic}
            isExpanded={expandedTopics[topic.id] !== false}
            onToggle={onToggleTopic}
          />
        ))}
      </section>

      <ReferenceSummarySection />
      <QuickRevision />
      <SelfCheckSection />
      <DiscussionSection />
    </>
  );
}
