export type ColorVariants = {
  [key: string]: {
    color: string;
    bgColor: string;
  };
};

export type HighlightBoxProps = {
  heading: string;
  subHeading?: string;
  icon: string;
  color: KeyOf<ColorVariants>;
};
