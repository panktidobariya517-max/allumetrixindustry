"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface SliderContextType {
  currentSlide: number;
  setCurrentSlide: (slide: number) => void;
  currentProduct: {
    title: string;
    category: string;
    color: string;
  };
  setCurrentProduct: (product: { title: string; category: string; color: string }) => void;
}

const SliderContext = createContext<SliderContextType | undefined>(undefined);

export function SliderProvider({ children }: { children: ReactNode }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentProduct, setCurrentProduct] = useState({
    title: "Aluminum Scrap",
    category: "Metal Import",
    color: "slate"
  });

  return (
    <SliderContext.Provider
      value={{
        currentSlide,
        setCurrentSlide,
        currentProduct,
        setCurrentProduct,
      }}
    >
      {children}
    </SliderContext.Provider>
  );
}

export function useSlider() {
  const context = useContext(SliderContext);
  if (context === undefined) {
    // Return default values when used outside of SliderProvider
    return {
      currentSlide: 0,
      setCurrentSlide: () => {},
      currentProduct: {
        title: "Aluminum Scrap",
        category: "Metal Import",
        color: "slate"
      },
      setCurrentProduct: () => {},
    };
  }
  return context;
}