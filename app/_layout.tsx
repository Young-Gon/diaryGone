import { DBContext } from "@/db-context";
import { FeelingSchema } from "@/model/FeelingSchema";
import { ThemeContext, darkColors, lightColors } from "@/theme/colors";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from "react";
import { useColorScheme } from "react-native";
import Realm from "realm";



export default function RootLayout() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? darkColors : lightColors;
  const [ready, setReady] = useState(false);
  const [realm, setRealm] = useState<any>();
  
  useEffect(() => {
    async function doAsyncStuff() {
      try {
        const db = await Realm.open({
            path: "diaryDB",
            schema: [FeelingSchema],
        });
        setRealm(db);
      } catch (e) {
        console.warn(e);
      } finally {
        setReady(true);
      }
    }

    doAsyncStuff();
  }, []);

  useEffect(() => {
    if (ready) {
      SplashScreen.hide();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }
  
  return (
    <ThemeContext.Provider value={colors}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <DBContext.Provider value={realm}>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="write" options={{ headerTitle: "Write"}} />
        </Stack>
        <StatusBar style="auto" />
      </DBContext.Provider>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
