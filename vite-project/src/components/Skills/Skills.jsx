import { useState, useEffect } from 'react';
import {
  SiReact,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiRedux,
  SiBootstrap,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiPwa
} from 'react-icons/si';
import skillsData from '../../data/skills.json';
import { getImageUrl } from '../../utils';
import styles from './Skills.module.css';

const skillIcons = {
  'React': SiReact,
  'HTML': SiHtml5,
  'CSS': SiCss3,
  'JavaScript': SiJavascript,
  'Git': SiGit,
  'GitHub': SiGithub,
  'MongoDB': SiMongodb,
  'Redux-Toolkit': SiRedux,
  'Next.js': SiNextdotjs,
  'TailwindCSS': SiTailwindcss,
  'Bootstrap': SiBootstrap,
  'PWA': SiPwa
};

const skillLevels = {
  'React': 88,
  'ASP.NET Core': 82,
  'Entity Framework': 78,
  'SQL': 85,
  'Redux-Toolkit': 85,
  'Dapper': 60,
  'MS SQL Server': 80,
  'HTML': 95,
  'CSS': 70,
  'JavaScript': 85,
  'Bootstrap': 80,
  'MongoDB': 50,
  'Next.js': 50,
  'TailwindCSS': 50,
  'GitHub': 85,
  'Git': 88,
  'VScode': 92,
  'PWA': 70,
  'IndexedDB': 72,
  'Dexie.js': 78
};

const getSkillLevel = (skillTitle) => skillLevels[skillTitle] ?? 70;

const SkillLogo = ({ skill }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const BrandIcon = skillIcons[skill.title];

  if (skill.imageSrc && !imageFailed) {
    return (
      <img
        src={getImageUrl(skill.imageSrc)}
        alt={`${skill.title} logo`}
        onError={() => setImageFailed(true)}
      />
    );
  }

  if (BrandIcon) {
    return <BrandIcon aria-label={`${skill.title} logo`} />;
  }

  return <span className={styles.logoInitials}>{skill.title.slice(0, 2).toUpperCase()}</span>;
};

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [visibleSkills, setVisibleSkills] = useState([]);

  // Get unique categories
  const categories = ['all', ...new Set(skillsData.map(skill => skill.category))];

  // Filter skills without changing the order defined in skills.json
  const filteredSkills = activeCategory === 'all'
    ? skillsData
    : skillsData.filter(skill => skill.category === activeCategory);

  // Animation effect for skill levels
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisibleSkills(filteredSkills);
    }, 50);

    return () => clearTimeout(timer);
  }, [activeCategory, filteredSkills]);

  const getCategoryLabel = (category) => {
    const labels = {
      'frontend': 'Frontend',
      'backend': 'Backend',
      'database': 'Database',
      'other': 'Other Technologies',
      'all': 'All Skills'
    };
    return labels[category] || category;
  };

  return (
    <section id="skills" className={styles.container}>
      <div className={styles.backgroundDecoration}>
        <div className={styles.decorationBlob1}></div>
        <div className={styles.decorationBlob2}></div>
      </div>

      <div className={styles.titleContainer}>
        <h2 className={styles.title}>My Skills</h2>
        <p className={styles.subtitle}>
          Here are the technologies and tools I've mastered through hands-on experience and continuous learning
        </p>
      </div>

      <div className={styles.categories}>
        {categories.map(category => (
          <button
            key={category}
            className={`${styles.categoryBtn} ${activeCategory === category ? styles.active : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {getCategoryLabel(category)}
          </button>
        ))}
      </div>

      <div className={styles.skillsGrid}>
        {visibleSkills.map((skill, index) => (
          <div
            className={styles.skillCard}
            key={skill.title}
            style={{
              animationDelay: `${index * 0.03}s`
            }}
          >
            <div className={styles.skillImageContainer}>
              <SkillLogo skill={skill} />
            </div>
            <h3 className={styles.skillName}>{skill.title}</h3>
            <div className={styles.skillLevel}>
              <div
                className={styles.skillLevelFill}
                style={{
                  width: `${getSkillLevel(skill.title)}%`,
                  animation: `fillBar 1s ease-out ${index * 0.1}s forwards`
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};