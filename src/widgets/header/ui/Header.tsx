import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/shared/ui/button/Button';
import { FlexContainer } from '@/shared/ui/flex-container/FlexContainer';
import { Search } from '@/features/search';
import { TfiMenuAlt } from "react-icons/tfi";
import logo from 'public/logo.png';
import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <FlexContainer direction='column' gap={"var(--gap-s)"} className={styles.header__content}>
        <FlexContainer gap={"var(--gap-m)"}>
          <Link className={styles.header__logo} href={"/"}>
            <Image 
              className={styles.header__img}
              src={logo}
              alt={"Logo"}
              loading='eager'
            />
          </Link>
          <FlexContainer className={styles.header__container} gap={"var(--gap-xs)"}>
            <Button className={styles.header__catalogBtn}>
              <span><TfiMenuAlt /></span>
              <span>Каталог</span>
            </Button>
            <Search />
          </FlexContainer>
        </FlexContainer>
      </FlexContainer>
    </header>
  )
}