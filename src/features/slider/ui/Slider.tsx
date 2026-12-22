'use client';

import { useState } from 'react';
import { type ReactNode, Children } from 'react';
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from 'react-icons/io';
import { useObserveSlider } from './Slider.observer';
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
      data-testid={isPrev ? 'prev-button' : 'next-button'}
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
  const slidesTotal = Children.count(children);
  const [currSlide, setCurrSlide] = useState<number>(0);
  const { 
    leftDisabled, 
    rightDisabled, 
    leftEdgeRef,
    rightEdgeRef,
    rootRef
  } = useObserveSlider();

  const handleMoveLeft = () => {
    if (currSlide === 0) return;

    setCurrSlide(currSlide - 1);
  }

  const handleMoveRight = () => {
    if (currSlide === slidesTotal - slidesVisible) return;
    
    setCurrSlide(currSlide + 1);
  }

  return (
    <div 
      ref={rootRef}
      className={styles.slider}
      style={{ 
        "--slider-gap": `${gap}rem`, 
        "--slides-visible": slidesVisible,
        "--slide-curr": currSlide,
      }} 
      data-testid="slider"
    >
      <div className={styles.slider__contentWrapper}>
        <div className={styles.slider__content}>
          {
            Children.map(children, (child, idx) => (
              <div className={styles.slider__elem}>
              { child }
              { idx === 0 && <div ref={leftEdgeRef} className={clsx(styles.slider__edge, styles.slider__edgeFirst)}></div> }
              { idx === slidesTotal - 1 && <div ref={rightEdgeRef} className={clsx(styles.slider__edge, styles.slider__edgeLast)}></div>}
              </div>
            ))
          }
        </div>
      </div>
      <SliderButton isDisabled={leftDisabled} clickHandler={handleMoveLeft} direction='prev' />
      <SliderButton isDisabled={rightDisabled} clickHandler={handleMoveRight} direction='next' />
    </div>
  )
}