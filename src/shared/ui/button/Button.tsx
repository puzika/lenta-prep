import type { ReactNode } from "react";
import styles from './Button.module.scss';

type ButtonProps = {
  children: ReactNode | ReactNode[],
  className?: string,
  clickHandler?: () => void,
}

export const Button = ({ children, className, clickHandler }: ButtonProps) => {
  return (
    <button onClick={clickHandler} className={`${styles.button} ${className}`}>
      { children }
    </button>
  )
}