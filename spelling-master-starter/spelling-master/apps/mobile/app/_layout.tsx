import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";

const qc = new QueryClient();
export default function RootLayout() {
  useEffect(() => {}, []);
  return (
    <QueryClientProvider client={qc}>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="practice" options={{ title: "Daily Practice" }} />
        <Stack.Screen name="insights/[id]" options={{ title: "Word" }} />
        <Stack.Screen name="revise" options={{ title: "Revise" }} />
        <Stack.Screen name="progress" options={{ title: "Progress" }} />
        <Stack.Screen name="dictation" options={{ title: "Dictation" }} />
        <Stack.Screen name="settings" options={{ title: "Settings" }} />
      </Stack>
    </QueryClientProvider>
  );
}