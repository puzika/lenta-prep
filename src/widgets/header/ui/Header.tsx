import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/shared/ui/button/Button';
import { FlexContainer } from '@/shared/ui/flex-container/FlexContainer';
import { Search } from '@/features/search';
import { TfiMenuAlt } from "react-icons/tfi";
import { BiSolidWrench } from 'react-icons/bi';
import { BiSolidCart } from "react-icons/bi";
import { BiSolidUser } from "react-icons/bi";
import logo from 'public/logo.png';
import clsx from 'clsx';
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
          <FlexContainer gap={"var(--gap-xxs)"}>
            <div className={styles.header__action}>
              <FlexContainer className={styles.header__actionContent} direction="column">
                <span className={clsx(styles.header__actionIcon, styles.header__actionIconServices)}>
                  <BiSolidWrench />
                </span>
                <span className={styles.header__actionLabel}>Услуги</span>
              </FlexContainer>
            </div>
            <div className={styles.header__action}>
              <FlexContainer direction="column" className={styles.header__actionContent}>
                <span className={styles.header__actionIcon}>
                  <BiSolidCart />
                </span>
                <span className={styles.header__actionLabel}>Корзина</span>
              </FlexContainer>
            </div>
            <div className={styles.header__action}>
              <FlexContainer direction='column' className={styles.header__actionContent}>
                <span className={styles.header__actionIcon}>
                  <BiSolidUser />
                </span>
                <span className={styles.header__actionLabel}>Профиль</span>
              </FlexContainer>
            </div>
          </FlexContainer>
        </FlexContainer>
      </FlexContainer>
    </header>
  )
}