import { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { useMutation } from "@tanstack/react-query";
import { api } from "../lib/api";

export default function Practice() {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [session, setSession] = useState<{session_id:number, items:any[]}|null>(null);

  useEffect(() => {
    api.generateDailyTest().then(setSession);
  }, []);

  if (!session) return <Text style={{ padding: 16 }}>Preparing your 50 words…</Text>;
  const item = session.items[idx];

  const check = useMutation({
    mutationFn: (payload: any) => api.checkSpelling(payload),
    onSuccess: () => {
      setInput("");
      setIdx((i) => i + 1);
    }
  });

  if (idx >= session.items.length) {
    return (
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 22, fontWeight: "600" }}>Session complete 🎉</Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ opacity: 0.6 }}>Word {idx + 1} / {session.items.length}</Text>
      <Text style={{ fontSize: 20 }}>Spell the word correctly:</Text>
      <Text style={{ fontSize: 28, fontWeight: "700" }}>{item.misspelled}</Text>
      <TextInput value={input} onChangeText={setInput} placeholder="Type your answer" style={{ borderWidth: 1, padding: 12, borderRadius: 8 }} />
      <Pressable onPress={() => check.mutate({ session_item_id: item.id ?? (idx+1), user_input: input, user_id: api.userId })} style={{ backgroundColor: "#111", padding: 14, borderRadius: 8 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>Check</Text>
      </Pressable>
      {check.data && (
        <View style={{ padding: 12, borderWidth: 1, borderRadius: 8 }}>
          <Text>{check.data.is_correct ? "✅ Correct" : "❌ Not quite"}</Text>
          <Text>Correct: {check.data.correct}</Text>
          <Text>Meaning: {check.data.meaning}</Text>
          <Text>Syllables: {check.data.syllables}</Text>
          <Text>Example: {check.data.example}</Text>
          <Text>Tip: {check.data.rule_tip}</Text>
        </View>
      )}
    </View>
  );
}