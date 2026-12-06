import { View, Text, StyleSheet, Switch} from 'react-native';
import { useTheme } from "../context/ThemeContext";

export default function AboutScreen() {

    const { isDark, setIsDark, background, textColor } = useTheme();

    return (
        <View style={{...styles.screen, backgroundColor: background}}>
            <Text style={{...styles.title, color:textColor}}>Task Manager</Text>

            <Text style={{color:textColor}}>
                A simple application for managing daily tasks,
                setting priorities and tracking completed tasks.
            </Text>

            <Text style={{color:textColor}}>Developed by Xiao</Text>
            <Text style={{color:textColor}}>Version 1.0</Text>
            {/* change Theme Button */}
            <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={{ color: textColor }}>Dark Mode</Text>
                <Switch value={isDark} onValueChange={setIsDark} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        margin: 10,
        padding: 10,
        gap: 10,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 50
    },
});