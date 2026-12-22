import { GoCheckCircleFill } from 'react-icons/go';
import { FlexContainer } from '@/shared/ui/flex-container/FlexContainer';
import { Button } from '@/shared/ui/button/Button';
import Image from 'next/image';
import styles from './PreviewCard.module.scss';

type PreviewCardProps = {
  thumbnail: string,
  title: string,
  stock: number,
  price: number
}

export const PreviewCard = ({ thumbnail, title, stock, price }: PreviewCardProps) => {
  return (
    <FlexContainer direction='column' gap={"var(--gap-xs)"} className={styles.previewCard}>
      <div className={styles.previewCard__imgWrapper}>
        <Image 
          className={styles.previewCard__img}
          src={thumbnail} 
          alt={title}
          fill
        />
      </div>
      <FlexContainer className={styles.previewCard__details} direction='column' gap={'var(--gap-xxs)'}>
        <div className={styles.previewCard__stock}>
          <span className={styles.previewCard__stockIcon}><GoCheckCircleFill /></span>
          <span className={styles.previewCard__stockUnit}>{stock} шт</span>
        </div>
        <p className={styles.previewCard__title}>{title}</p>
        <div className={styles.previewCard__price}>
          <p>${ price }</p>
        </div>
      </FlexContainer>
      <Button>В корзину</Button>
    </FlexContainer>
  )
}