import { DBContext } from "@/db-context";
import { ThemeContext } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { FlatList, Pressable, PressableProps, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn, FadeOut, Layout } from 'react-native-reanimated';

interface RecordItemProps extends PressableProps {
    db: any;
    item: any;
};

function RecordItem({db, item, children, ...props }: RecordItemProps) {
    const colors = useContext(ThemeContext);
    const router = useRouter();
    return (
        <Animated.View
            layout={Layout.springify()}
            entering={FadeIn.duration(200)}
            exiting={FadeOut.duration(160)}
            style={{ marginBottom: 15 }}
        >
            <Pressable
                style={{
                    backgroundColor: colors.card,
                    padding: 20,
                    borderRadius: 10,
                }}
                onPress={() => {
                    router.navigate(`/write?id=${item.id}`);
                }}
            >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <View>
                        {item.emotions.length > 0 && (
                            <Text style={{ color: colors.text, fontSize: 18, marginBottom: 10 }}>
                                {item.emotions.join(' ')}
                            </Text>
                        )}
                        <Text style={{ color: colors.text, fontSize: 18 }}>
                            {item.notes}
                        </Text>
                        <Text style={{ color: colors.secondaryText, marginTop: 10 }}>
                            {new Date(item.date).toLocaleString()}
                        </Text>
                    </View>
                    <View style={{ flexDirection: 'row', }}>
                        <TouchableOpacity onPress={() => {
                            // 삭제 기능 구현
                            console.log("Deleting", item);
                            db.write(() => {
                                db.delete(item);
                            });
                        }}>
                            <Ionicons name="trash" size={24} color={colors.secondaryText} style={{ marginHorizontal: 10 }} />
                        </TouchableOpacity>
                        <Ionicons name="chevron-forward" size={24} color={colors.secondaryText} />
                    </View>
                </View>
            </Pressable>
        </Animated.View>
    )
}

export default function HomeScreen() {
    const router = useRouter();
    const colors = useContext(ThemeContext);
    const db = useContext(DBContext);
    const [feelings, setFeelings] = useState(db.objects("Feeling"));

    React.useEffect(() => {
        const feelingsData = db.objects("Feeling");
        console.log(feelingsData);
        setFeelings(feelingsData);
        feelingsData.addListener(() => {
            setFeelings(db.objects("Feeling"));
        });
        return () => {
            feelingsData.removeAllListeners();
        };
    }, []);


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
            <FlatList
                data={feelings.sorted("date", true)}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 20 }}
                ItemSeparatorComponent={() => <View style={{ height: 15 }}></View>}
                renderItem={({ item }) => (
                    <RecordItem item={item} db={db}/>
                )}
            />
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