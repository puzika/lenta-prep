import { PaddedContainer } from '@/shared/ui/padded-container/PaddedContainer';
import { FlexContainer } from '@/shared/ui/flex-container/FlexContainer';
import { InfiniteSlider } from '@/features/infinite-slider';
import styles from './Hero.module.scss';

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <PaddedContainer>
        <FlexContainer className={styles.hero__content} gap={"var(--gap-xxl)"}>
          <InfiniteSlider />
        </FlexContainer>
      </PaddedContainer>
    </section>
  )
}