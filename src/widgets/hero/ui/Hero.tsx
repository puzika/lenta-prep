import { PaddedContainer } from '@/shared/ui/padded-container/PaddedContainer';
import { FlexContainer } from '@/shared/ui/flex-container/FlexContainer';
import { Slider } from '@/features/slider/ui/Slider';
import Image from 'next/image';
import styles from './Hero.module.scss';

const BANNERS = [
  { id: 1, img: 'https://media.domlenta.ru/cms/banners/58/15/TgY5PMJLRlzAudVQNDTE.png' },
  { id: 2, img: 'https://media.domlenta.ru/cms/banners/f2/05/z36tJWlqDndD8JknAMLT.jpg' },
  { id: 3, img: 'https://media.domlenta.ru/cms/banners/81/e9/7gecXMYvZQPY8hRwGyET.png' },
  { id: 4, img: 'https://media.domlenta.ru/cms/banners/c0/eb/dz3NZ9NVfW8pS7jZzQIf.jpg' },
  { id: 5, img: 'https://media.domlenta.ru/cms/banners/ba/d4/O6djBWw0FtzzRndTietI.png' },
  { id: 6, img: 'https://media.domlenta.ru/cms/banners/ea/bf/zRe8wkCsFo8PM2tzZeiq.jpg' },
  { id: 7, img: 'https://media.domlenta.ru/cms/banners/64/16/XRpKE525KaPX0wR6Q1C7.jpg' },
  { id: 8, img: 'https://media.domlenta.ru/cms/banners/57/ee/Fp84KbsnUWvLT0q31Sfa.jpg' },
  { id: 9, img: 'https://media.domlenta.ru/cms/banners/94/58/dXdv4VJgLQmZCQdDxlvr.jpg' },
  { id: 10, img: 'https://media.domlenta.ru/cms/banners/70/65/CEIeBTj9YZSq9Vk6dQMU.jpg' },
  { id: 11, img: 'https://media.domlenta.ru/cms/banners/ce/db/8SKg6sWlIZRGWqkaUteb.jpg' },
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
                    loading={id === 1 ? 'eager' : 'lazy'}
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