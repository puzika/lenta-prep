import type { ReactNode } from 'react';
import styles from './PaddedContainer.module.scss';

type PaddedContainerProps = {
  children?: ReactNode | ReactNode[],
}

export const PaddedContainer = ({ children }: PaddedContainerProps) => {
  return (
    <div className={styles.paddedContainer}>{ children }</div>
  )
}