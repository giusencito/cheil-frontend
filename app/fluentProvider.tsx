"use client";

import { BrandVariants, createLightTheme, Theme, FluentProvider } from "@fluentui/react-components";

export const ChevilFluentProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
const chevilV: BrandVariants = {
  10: "#060201",
  20: "#261109",
  30: "#421710",
  40: "#581C13",
  50: "#701F16",
  60: "#882219",
  70: "#A2251C",
  80: "#BC261E",
  90: "#D62721",
  100: "#EF2C26",
  110: "#F6503D",
  120: "#FC6C55",
  130: "#FF856E",
  140: "#FF9E89",
  150: "#FFB5A4",
  160: "#FFCABE"
};

const chevilVTheme: Theme = {
  ...createLightTheme(chevilV),
};
 return <FluentProvider theme={chevilVTheme}>{children}</FluentProvider>;
}