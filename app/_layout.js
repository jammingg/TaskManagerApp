import { Stack , router } from "expo-router"
import { Pressable, Text } from "react-native";
import { ThemeProvider } from "../context/ThemeContext";

export default function RootLayout() {
    return (
        <ThemeProvider>
            <Stack>
                <Stack.Screen name="index" options={{ title: "My Tasks", headerRight: () => (
                            <Pressable onPress={() => router.push("/about")}>
                                <Text>About</Text>
                            </Pressable>
                        )}} />
                <Stack.Screen name="task/[id]" options={{title:"Task"} } />
                <Stack.Screen name="about" />
            </Stack>
        </ThemeProvider>
    );
}