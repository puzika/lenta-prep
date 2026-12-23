'use client';

import { catchError, type ErrorInfo } from "next/error"
import { Button } from "../button/Button"
import { FlexContainer } from "../flex-container/FlexContainer"
import styles from './CustomError.module.scss';

type CustomErrorProps = {
  label: string
}

export const CustomError = catchError(
  ({ label }: CustomErrorProps, { retry, error }: ErrorInfo) => {
    const errorMessage = error instanceof Error ? error.message : 'Unknown Error';

    return (
      <FlexContainer className={styles.customError} direction="column" gap="var(--gap-s)">
        <FlexContainer direction="column" gap="var(--gap-xxs)">
          <p>{ label }</p>
          <p>{ errorMessage }</p>
        </FlexContainer>
        <Button clickHandler={retry}>Загрузить заново</Button>
      </FlexContainer>
    )
  }
)