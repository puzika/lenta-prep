import { PaddedContainer } from '@/shared/ui/padded-container/PaddedContainer';
import { FlexContainer } from '@/shared/ui/flex-container/FlexContainer';
import { Slider } from '@/features/slider/ui/Slider';
import { CategoryCard } from '@/entities/CategoryCard';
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
  { id: 9, img: 'https://media.domlenta.ru/cms/banners/70/65/CEIeBTj9YZSq9Vk6dQMU.jpg' },
  { id: 10, img: 'https://media.domlenta.ru/cms/banners/ce/db/8SKg6sWlIZRGWqkaUteb.jpg' },
]

const BannerSlider = () => {
  return (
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
  )
}

const CATEGORIES = [
  { id: 1, categoryName: 'Искусственные ели, еловые гирлянды, венки, ветки', img: 'https://media.domlenta.ru/cms/banners/93/90/7FC1JexKtXIPH97oqTer.png' },
  { id: 2, categoryName: 'Плитка', img: 'https://media.domlenta.ru/cms/banners/7d/ea/pOxkC4WbnA2205hOHoRW.png' },
  { id: 3, categoryName: 'Напольные покрытия', img: 'https://media.domlenta.ru/cms/banners/1c/6c/LCXD3Ed9mtli8n9sJGkq.png' },
  { id: 4, categoryName: 'Окна и двери', img: 'https://media.domlenta.ru/cms/banners/f5/72/M9OrXOQn74b2shyr9fBP.png' },
  { id: 5, categoryName: 'Сантехника', img: 'https://media.domlenta.ru/cms/banners/9c/48/lj445WR3xQ0kS374tAgG.png' },
  { id: 6, categoryName: 'Декор', img: 'https://media.domlenta.ru/cms/banners/1b/fd/uxNerbNCHXquBWcoakTJ.png' },
  { id: 7, categoryName: 'Сад и досуг', img: 'https://media.domlenta.ru/cms/banners/4a/1f/a4U8EQD5JOu3XLbdnbmI.png' },
  { id: 8, categoryName: 'Электрика', img: 'https://media.domlenta.ru/cms/banners/ae/c1/q2O8bqf8C74FrCknoL8a.png' }
];

const CategoriesSlider = () => {
  return (
    <Slider slidesVisible={4} gap={0.8}>
      {
        CATEGORIES.map(({ id, categoryName, img }) => (
          <CategoryCard key={id} categoryName={categoryName} img={img} />
        ))
      }
    </Slider>
  )
}

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <PaddedContainer>
        <FlexContainer className={styles.hero__content} direction='column' gap={"var(--gap-xxl)"}>
          <BannerSlider />
          <CategoriesSlider />
        </FlexContainer>
      </PaddedContainer>
    </section>
  )
}