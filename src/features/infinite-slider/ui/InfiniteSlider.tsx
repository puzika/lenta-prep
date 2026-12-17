'use client';

import SlideImgOne from 'public/1.jpg';
import SlideImgTwo from 'public/2.jpg';
import SlideImgThree from 'public/3.jpg';
import SlideImgFour from 'public/4.jpg';
import Image from 'next/image';
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from 'react-icons/io';
import clsx from 'clsx';
import styles from './InfiniteSlider.module.scss';

const IMAGES = [
  { id: 1, img: SlideImgOne },
  { id: 2, img: SlideImgTwo },
  { id: 3, img: SlideImgThree },
  { id: 4, img: SlideImgFour },
];

type SliderButtonProps = {
  direction: 'prev' | 'next',
  clickHandler?: () => void,
  isDisabled?: boolean,
}

const SliderButton = ({ direction, clickHandler, isDisabled }: SliderButtonProps) => {
  const isPrev = direction === 'prev';

  return (
    <button
      onClick={clickHandler} 
      className={clsx(
        styles.infiniteSlider__btn, 
        isPrev ? styles.infiniteSlider__btnPrev : styles.infiniteSlider__btnNext,
        { [styles.infiniteSlider__btnDisabled]: isDisabled }
      )}
    >
      { isPrev ? <IoIosArrowBack /> : <IoIosArrowForward /> }
    </button>
  )
}

export const InfiniteSlider = () => {
  return (
    <div className={styles.infiniteSlider}>
      <div className={styles.infiniteSlider__images}>
        {
          IMAGES.map(({ id, img }, idx) => (
            <div className={styles.infiniteSlider__imgContainer} key={id}>
              <Image
                className={styles.infiniteSlider__img}
                src={img}
                alt={`banner image ${idx}`}
                fill
              />
            </div>
          ))
        }
      </div>
      <SliderButton direction="prev" />
      <SliderButton direction="next" />
    </div>
  )
}