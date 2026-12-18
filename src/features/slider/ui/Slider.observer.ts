import { useEffect, useRef, useState } from "react";

export const useObserveSlider = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const leftEdgeRef = useRef<HTMLDivElement | null>(null);
  const rightEdgeRef = useRef<HTMLDivElement | null>(null);
  const [leftDisabled, setLeftDisabled] = useState<boolean>(false);
  const [rightDisabled, setRightDisabled] = useState<boolean>(false);
  
  useEffect(() => {
    if (!leftEdgeRef.current || !rightEdgeRef.current) return;

    const observerLeft = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setLeftDisabled(true);
      else setLeftDisabled(false);
    }, { root: rootRef.current });

    const observerRight = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setRightDisabled(true);
      else setRightDisabled(false);
    }, { root: rootRef.current });

    observerLeft.observe(leftEdgeRef.current);
    observerRight.observe(rightEdgeRef.current);

    return () => {
      if (leftEdgeRef.current) observerLeft.observe(leftEdgeRef.current);
      if (rightEdgeRef.current) observerRight.observe(rightEdgeRef.current);
    }
  }, []);

  return {
    rootRef,
    leftEdgeRef,
    rightEdgeRef,
    leftDisabled,
    rightDisabled,
  }
}