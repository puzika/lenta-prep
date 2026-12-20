import Image, { type StaticImageData } from 'next/image';
import { FlexContainer } from '@/shared/ui/flex-container/FlexContainer';
import styles from './CategoryCard.module.scss';

type CategoryCardProps = {
  categoryName: string,
  img: string | StaticImageData,
}

export const CategoryCard = ({ categoryName, img }: CategoryCardProps) => {
  return (
    <FlexContainer direction='column' gap={'var(--gap-xxs)'} className={styles.categoryCard}>
      <div className={styles.categoryCard__imgWrapper}>
        <Image 
          src={img}
          alt={categoryName}
          width={80}
          height={80}
        />
      </div>
      <p className={styles.categoryCard__name}>{categoryName}</p>
    </FlexContainer>
  )
}