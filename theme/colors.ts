import { createContext, useMemo } from "react";
import { useColorScheme } from "react-native";

export type Colors = {
  card: string;
  background: string;
  primary: string;
  text: string;
  secondaryText: string;
  accent: string;
};

export const darkColors: Colors = {
  card: '#1E1E1E',
  background: '#121212',
  primary: '#1E88E5',
  text: '#FFFFFF',
  secondaryText: '#B0B0B0',
  accent: '#FF4081',
};

export const lightColors: Colors = {
  card: "#f7f1e3",
  background: '#FFFFFF',
  primary: '#1E88E5',
  text: '#000000',
  secondaryText: '#4F4F4F',
  accent: '#FF4081',
};

export const ThemeContext = createContext<Colors>(darkColors);

export const useThemedStyles = <T>(styleCenerator: (colors: Colors) => T) => {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? darkColors : lightColors;
  const styles = useMemo(() => styleCenerator(colors), [colorScheme, styleCenerator]);
  return styles;
}

export default {
  light: lightColors,
  dark: darkColors,
};
