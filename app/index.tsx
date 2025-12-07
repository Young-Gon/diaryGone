import { ThemeContext } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import React, { useContext } from "react";
import { Pressable, Text, View } from "react-native";

export default function HomeScreen() {
    const router = useRouter();
    const colors = useContext(ThemeContext);
    return (
        <View
            style={{
                flex: 1,
                backgroundColor: colors.background,
            }}
        >
            <Text
                style={{
                    fontSize: 38,
                    fontWeight: 'bold',
                    marginTop: 100,
                    marginHorizontal: 50
                }}
            >My Journal</Text>
            <Link href="./write" asChild>
                <Pressable
                    style={{
                        position: 'absolute',
                        bottom: 50,
                        right: 50,
                        backgroundColor: colors.primary,
                        borderRadius: 50,
                        padding: 15
                    }}
                >
                    <Ionicons name="add" size={48} color="white" />
                </Pressable>
            </Link>
        </View>
    );
}