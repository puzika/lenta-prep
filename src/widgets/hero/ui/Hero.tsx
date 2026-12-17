import { PaddedContainer } from '@/shared/ui/padded-container/PaddedContainer';
import { FlexContainer } from '@/shared/ui/flex-container/FlexContainer';
import { Slider } from '@/features/slider/ui/Slider';
import Image from 'next/image';
import BannerOne from 'public/1.jpg';
import BannerTwo from 'public/2.jpg';
import BannerThree from 'public/3.jpg';
import BannerFour from 'public/4.jpg';
import styles from './Hero.module.scss';

const BANNERS = [
  { id: 1, img: BannerOne },
  { id: 2, img: BannerTwo },
  { id: 3, img: BannerThree },
  { id: 4, img: BannerFour },
]

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <PaddedContainer>
        <FlexContainer className={styles.hero__content} direction='column' gap={"var(--gap-xxl)"}>
          <Slider slidesVisible={1}>
            {
              BANNERS.map(({ id, img }) => (
                <div className={styles.hero__banner} key={id}>
                  <Image 
                    src={img}
                    alt={"Banner image"}
                    fill
                  />
                </div>
              ))
            }
          </Slider>
        </FlexContainer>
      </PaddedContainer>
    </section>
  )
}