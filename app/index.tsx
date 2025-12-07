import { DBContext } from "@/db-context";
import { ThemeContext } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import { FlatList, Pressable, PressableProps, Text, View } from "react-native";

interface RecordItemProps extends PressableProps {
    item: any;
};

function RecordItem({ item,children, ...props }: RecordItemProps) {
    const colors = useContext(ThemeContext);
    const router = useRouter();
    return (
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
            <View>
            {item.emotions.length > 0 && (
            <Text style={{ color: colors.text, fontSize: 18, marginBottom: 10 }}>
                {item.emotions.join(' ')}
            </Text>
            )}
            <Text style={{ color: colors.text, fontSize: 18 }}>
                {item.notes}
            </Text>
            </View>
        </Pressable>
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
                ItemSeparatorComponent={()=><View style={{height: 15}}></View>}
                renderItem={({ item }) => (
                    <RecordItem item={item} />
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