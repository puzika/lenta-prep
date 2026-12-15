import Link from 'next/link';
import Image from 'next/image';
import logo from 'public/logo.png';
import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header__content}>
        <div className={styles.header__main}>
          <Link className={styles.header__logo} href={"/"}>
            <Image 
              className={styles.header__img}
              src={logo}
              alt={"Logo"}
              loading='eager'
            />
          </Link>
        </div>
      </div>
    </header>
  )
}