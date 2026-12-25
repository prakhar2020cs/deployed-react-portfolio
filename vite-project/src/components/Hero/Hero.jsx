import { getImageUrl } from '../../utils';
import { useTypewriter } from '../../hooks/useTypewriter';
import styles from "./Hero.module.css";
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';

function Hero() {
  const roles = [
    "Full-Stack Developer",
    "ASP.NET Core Developer",
    "React Developer"
  ];

  const currentRole = useTypewriter(roles.join(' | '), 80, 1600);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume/Prakhar_Sharma_Resume.pdf';
    link.download = 'Prakhar-Sharma-Resume.pdf';
    link.click();
    
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.container}>
      <div className={styles.backgroundElements}>
        <div className={styles.gradientBlob1}></div>
        <div className={styles.gradientBlob2}></div>
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Prakhar Sharma</h1>
        <h2 className={styles.subtitle}>{currentRole}</h2>
        <p className={styles.description}>
          Full-stack developer with 2 years of experience building enterprise applications using ASP.NET Core, Entity Framework Core, React.js, and SQL Server. Experienced in REST APIs, secure workflows, database optimization, and offline-first applications.
        </p>
        <div className={styles.buttons}>
          <button className={styles.primaryBtn} onClick={handleDownloadResume}>
            <FaDownload /> Download Resume
          </button>
          <button
            className={styles.secondaryBtn}
            onClick={scrollToContact}
          >
            Contact Me
          </button>
        </div>
        <div className={styles.socialLinks}>
          <a
            href="https://github.com/prakhar2020cs"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/prakhar-sharma-96a831272"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      <img
        className={styles.heroImg}
        src={getImageUrl("hero/heroImage.jpg")}
        alt="Prakhar Sharma"
      />
    </section>
  );
}

export default Hero