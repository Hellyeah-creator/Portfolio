import type { ExperienceItem } from '../types';

interface ExperienceCardProps {
  experience: ExperienceItem;
  compact?: boolean;
}

export function ExperienceCard({ experience, compact = false }: ExperienceCardProps) {
  const dateRange = experience.current
    ? `${experience.startDate} – Present`
    : `${experience.startDate}${experience.endDate ? ` – ${experience.endDate}` : ''}`;

  const courseNote = [experience.courseCode, experience.courseTitle, experience.term]
    .filter(Boolean)
    .join(' · ');

  return (
    <article className="entry">
      <div>
        <span className="role-label">{experience.type}</span>
        <span className="date mono">{dateRange}</span>
      </div>

      <div>
        <h3>{experience.role}</h3>
        <p className="org">
          {experience.organization} · {experience.location}
        </p>
        <p>{experience.summary}</p>

        {!compact && experience.statusNote && (
          <p className="note status-note">{experience.statusNote}</p>
        )}

        {!compact && courseNote && (
          <p className="note course-note">{courseNote}</p>
        )}

        {!compact && experience.responsibilities.length > 0 && (
          <ul>
            {experience.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        {!compact && experience.technologies && experience.technologies.length > 0 && (
          <ul aria-label="Topics and technologies" className="taglist">
            {experience.technologies.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
