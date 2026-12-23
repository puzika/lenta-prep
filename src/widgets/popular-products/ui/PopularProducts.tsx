import { Suspense } from "react";
import { PaddedContainer } from "@/shared/ui/padded-container/PaddedContainer";
import { FlexContainer } from "@/shared/ui/flex-container/FlexContainer";
import { Slider } from "@/features/slider/ui/Slider";
import { PreviewCard } from "@/entities/PreviewCard";
import { PreviewCardSkeleton } from "@/entities/PreviewCard/ui/PreviewCard.skeleton";
import { CustomError } from "@/shared/ui/custom-error/CustomError";
import styles from './PopularProducts.module.scss';

const PopularProductsSkeleton = () => {
  return (
    <Slider slidesVisible={5} gap={1.6}>
      <PreviewCardSkeleton height={43} />
      <PreviewCardSkeleton height={43} />
      <PreviewCardSkeleton height={43} />
      <PreviewCardSkeleton height={43} />
      <PreviewCardSkeleton height={43} />
    </Slider>
  )
}

const PopularProductsContent = async () => {
  const res = await fetch('https://dummyjson.com/products?limit=10');

  if (!res.ok) throw new Error('Something went wrong');

  const { products } = await res.json() as { products: { id: number, title: string, price: number, stock: number, thumbnail: string }[] };

  return (
    <Slider slidesVisible={5} gap={1.6}>
      {products.map(({ id, ...props }) => (
        <PreviewCard key={id} {...props} />
      ))}
    </Slider>
  )
}

export const PopularProducts = () => {
  return (
    <section className={styles.popularProducts}>
      <PaddedContainer>
        <FlexContainer className={styles.popularProducts__content} direction="column" gap={'var(--gap-s)'}>
          <h2 className={styles.popularProducts__heading}>Популярные товары</h2>
          <CustomError label="Something went terribly wrong">
            <Suspense fallback={<PopularProductsSkeleton />}>
              <PopularProductsContent />
            </Suspense>
          </CustomError>
        </FlexContainer>
      </PaddedContainer>
    </section>
  )
}