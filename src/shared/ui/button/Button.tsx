import type { ReactNode } from "react";
import styles from './Button.module.scss';

type ButtonProps = {
  children: ReactNode | ReactNode[],
  className?: string,
}

export const Button = ({ children, className }: ButtonProps) => {
  return (
    <button className={`${styles.button} ${className}`}>
      { children }
    </button>
  )
}