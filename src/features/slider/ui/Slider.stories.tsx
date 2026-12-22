import { type ComponentProps } from "react";
import preview from "../../../../.storybook/preview";
import { Slider } from "./Slider";

type SliderProps = Omit<ComponentProps<typeof Slider>, "children"> & { itemCount: number };

const SliderWithItems = ({ itemCount, ...props }: SliderProps) => {
  return (
    <Slider {...props}>
      {Array.from({ length: itemCount }, (_, i) => (
        <div style={{ backgroundColor: "red", height: "10rem" }} key={i} data-testid="slide-item">
          Item {i + 1}
        </div>
      ))}
    </Slider>
  )
}

const meta = preview.meta({
  title: 'Feature/Slider',
  component: SliderWithItems,
  args: { itemCount: 6, slidesVisible: 3, gap: 2 }
});

export const Default = meta.story();
export const NowhereToSlide = meta.story({
  args: { itemCount: 3, slidesVisible: 3, gap: 2 },
})