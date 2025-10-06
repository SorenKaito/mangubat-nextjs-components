import styles from './SkillsList.module.css';

const SkillsList = () => {
  return (
    <div className={styles.skills}>
      <h3>Skills</h3>
      <ul>
        <li>JavaScript</li>
        <li>React</li>
        <li>Next.js</li>
      </ul>
    </div>
  );
};

export default SkillsList;
