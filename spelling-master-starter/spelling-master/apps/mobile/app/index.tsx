import { Link } from "expo-router";
import { View, Text, Pressable } from "react-native";
import ProgressBar from "../components/ProgressBar";

export default function Home() {
  return (
    <View style={{ padding: 16, gap: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: "600" }}>Spelling Master</Text>
      <Text>Today’s goal: 50 words</Text>
      <ProgressBar value={0.1} />
      <Pressable style={{ backgroundColor: "#111", padding: 14, borderRadius: 8 }}>
        <Link href="/practice" style={{ color: "#fff", textAlign: "center" }}>Start today’s 50</Link>
      </Pressable>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <Link href="/revise">Revise Mistakes</Link>
        <Link href="/progress">Progress</Link>
        <Link href="/dictation">Dictation</Link>
      </View>
    </View>
  );
}