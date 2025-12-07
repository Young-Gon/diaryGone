import { DBContext } from "@/db-context";
import { ThemeContext } from "@/theme/colors";
import { useRouter } from "expo-router";
import { useSearchParams } from "expo-router/build/hooks";
import { useContext, useEffect, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

const emotion = [ "😊", "😂", "😒", "😍","😶","🤨","😛","🤑","😨","🥺"]

export default function WriteScreen() {
    const colors = useContext(ThemeContext);
    const db = useContext(DBContext);
    const router = useRouter();
    const [text, setText] = useState('');
    const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
    const _searchParams = useSearchParams();
    const id: string | undefined = (_searchParams as any).id ?? (typeof (_searchParams as any).get === 'function' ? (_searchParams as any).get('id') : undefined);

    useEffect(() => {
        if (!id) return;
        try {
            const rec = db.objects("Feeling").filtered(`id == "${id}"`)[0];
            if (rec) {
                console.log(rec);
                setText(rec.notes ?? '');
                setSelectedEmotions(rec.emotions ? [...rec.emotions] : []);
            }
        } catch (e) {
            console.warn('Failed to load record for id', id, e);
        }
    }, [id]);

    function onSave() {
        if(text.length === 0 ) {
            Alert.alert("Please write something before saving.");
            return;
        }
        console.log("Saving", {id, text, selectedEmotions});
        db.write(() => {
            if (id) {
                db.create("Feeling", {
                    id: id,
                    notes: text,
                    emotions: selectedEmotions,
                    date: new Date(),
                }, 'modified');
            } else {
                db.create("Feeling", {
                    id: new Date().getTime().toString(),
                    notes: text,
                    emotions: selectedEmotions,
                    date: new Date(),
                });
            }
        });
        setText('');
        setSelectedEmotions([]);
        router.back();
    }
    console.log(selectedEmotions);
  return (
    <View
    style={{
        flex: 1,
        backgroundColor: colors.background,
    }}>
        <Text style={{color:colors.text, fontSize: 38, fontWeight: 'bold', marginTop: 100, marginHorizontal: 50}}>
            How do you feel today?
        </Text>
        <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginHorizontal: 50,
            marginTop: 20,
        }}>
            {emotion.map((emo, index) => (
                <Pressable
                key={index}
                onPress={() => {
                    if (selectedEmotions.includes(emo)) {
                        setSelectedEmotions(selectedEmotions.filter((e) => e !== emo));
                    } else {
                        setSelectedEmotions([...selectedEmotions, emo]);
                    }
                }}
                style={{
                    backgroundColor: selectedEmotions.includes(emo) ? colors.accent : "transparent",
                    borderRadius: 20,
                    margin: 5,
                }}
                >
                <Text style={{fontSize: 32, margin: 5}}>
                    {emo}
                </Text>
                </Pressable>
            ))}
        </View>
        <TextInput style={{
            backgroundColor: colors.text,
            color: colors.background,
            margin: 20,
            padding: 15,
            borderRadius: 20,
        }}
        value={text}
        onChangeText={setText}
        multiline={true} 
        numberOfLines={20} 
        placeholder="Write your feelings..."
        placeholderTextColor="gray"/>
        <Pressable style={{
            backgroundColor: colors.accent,
            position: 'absolute',
            bottom: 50,
            right: 50,
            left: 50,
            padding: 15,
            borderRadius: 50
        }}
        onPress={onSave}>
            <Text style={{color: 'white', fontSize: 18, fontWeight: 'bold', textAlign: 'center'}}>Save Entry</Text>
        </Pressable>
    </View>
  );
}