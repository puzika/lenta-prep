import { FlexContainer } from '@/shared/ui/flex-container/FlexContainer';
import { GoSearch } from "react-icons/go";
import styles from './Search.module.scss';

export const Search = () => {
  return (
    <form className={styles.search}>
      <label className={styles.search__label}>
        <FlexContainer className={styles.search__container}>
          <input placeholder="Плитка для ванной" className={styles.search__field} type="text" />
          <div className={styles.search__icon}>
            <GoSearch />
          </div>
        </FlexContainer>
      </label>
    </form>
  )
}