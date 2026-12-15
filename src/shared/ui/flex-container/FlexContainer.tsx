import type { ReactNode } from 'react';
import styles from './FlexContainer.module.scss';
import clsx from 'clsx';

type FlexContainerProps = {
  children: ReactNode | ReactNode[],
  direction?: 'row' | 'column',
  gap?: string,
  className?: string,
}

export const FlexContainer = ({ children, direction = 'row', gap = "0", className }: FlexContainerProps) => {
  return (
    <div className={clsx(styles.flexContainer, className)} style={{"--flex-direction": direction, "--flex-gap": gap }}>
      { children }
    </div>
  )
}