'use client';

import { useState } from 'react';
import { type ReactNode, Children } from 'react';
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from 'react-icons/io';
import clsx from 'clsx';
import styles from './Slider.module.scss';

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
        styles.slider__btn, 
        isPrev ? styles.slider__btnPrev : styles.slider__btnNext,
        { [styles.slider__btnDisabled]: isDisabled }
      )}
    >
      { isPrev ? <IoIosArrowBack /> : <IoIosArrowForward /> }
    </button>
  )
}

type SliderProps = {
  children: ReactNode | ReactNode[],
  slidesVisible?: number,
  isInfinite?: boolean,
  gap?: number,
}

export const Slider = ({ children, slidesVisible = 1, gap = 0 }: SliderProps) => {
  const [currSlide, setCurrSlide] = useState<number>(0);

  const handleMoveLeft = () => {
    if (currSlide === 0) return;

    setCurrSlide(currSlide - 1);
  }

  const handleMoveRight = () => {
    if (currSlide === Children.count(children) - slidesVisible) return;
    
    setCurrSlide(currSlide + 1);
  }

  return (
    <div className={styles.slider}>
      <div className={styles.slider__contentWrapper}>
        <div 
          style={{ 
            "--slider-gap": `${gap}rem`, 
            "--slides-visible": slidesVisible,
            "--slide-curr": currSlide,
          }} 
          className={styles.slider__content}
        >
          {
            Children.map(children, child => (
              <div className={styles.slider__elem}>{ child }</div>
            ))
          }
        </div>
      </div>
      <SliderButton clickHandler={handleMoveLeft} direction='prev' />
      <SliderButton clickHandler={handleMoveRight} direction='next' />
    </div>
  )
}