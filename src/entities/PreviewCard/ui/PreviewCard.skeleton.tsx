import styles from './PreviewCard.skeleton.module.scss';

type PreviewCardSkeletonProps = {
  height: number,
}

export const PreviewCardSkeleton = ({ height }: PreviewCardSkeletonProps) => {
  return (
    <div style={{ "--card-height": `${height}rem` }} className={styles.previewCardSkeleton}></div>
  )
}