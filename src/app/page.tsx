import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>School Management System</h1>
      <p className={styles.description}>
        Welcome to the School Management System. Use the links below to add a
        new school or view the list of schools.
      </p>
      <div className={styles.links}>
        <Link href="/addSchool" className={styles.linkButton}>
          Add New School
        </Link>
        <Link href="/showSchools" className={styles.linkButton}>
          View Schools
        </Link>
      </div>
    </div>
  );
}
