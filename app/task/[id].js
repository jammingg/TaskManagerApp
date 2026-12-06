import { Link, Stack, router, useLocalSearchParams} from "expo-router";
import { Pressable, StyleSheet, Text, View, TextInput, Button } from "react-native";
import { useState} from "react";
import { getTask, TASKS } from "../../data/tasks";
import { useTheme } from "../../context/ThemeContext";

export default function TaskScreen(){
	const { id} = useLocalSearchParams();
    const { background, textColor } = useTheme();

    const isNewTask = id === "new";

    // TODO: Assign a new ID for new adding
    const task = isNewTask? {
        id: "newTask",
        name: "",
        description: "",
        deadLine: "",
        color: "green",
        completed: false
    } : getTask(id);
	
	if(!task){
		return (
            <View>
                <Text>No Planet called {id}</Text>
                <Link href="/">Home</Link>
            </View>
        );
	}
    // const index = TASKS.indexOf(task);

    const [color, setColor] = useState(task.color);
    const date = new Date(Date.now());
    
    function handleSave() {
        // TODO: Save the modified task here later
        router.back();
    }

    return (
        <View style={{...styles.screen, backgroundColor:background}}>

            <Stack.Screen options={{ title: isNewTask ? "Add Task" : `Edit Task #${id}`}} />
            <Text style={{...styles.header, color:textColor}}>Task name:</Text>
            <View style={{...styles.box, borderLeftWidth: 6, borderColor: color}}>       
                <TextInput style={{...styles.name, color:textColor}} defaultValue={task.name} placeholder="Enter task name." />
            </View>
            <Text style={{...styles.header, color:textColor}}>Description:</Text>
            <View style={{...styles.box, borderColor:textColor}}>  
                <TextInput style={{...styles.description, color:textColor}} defaultValue={task.description} placeholder="Enter a description." />
            </View>
            <Text style={{...styles.header, color:textColor}}>Deadline:</Text>
            <View style={{...styles.box, borderColor:textColor}}>
                <TextInput style={{...styles.deadLine, color:textColor}} defaultValue={date.toLocaleDateString()} placeholder="Enter a date." />
            </View>
            
            <Text style={{...styles.header, color:textColor}}>Priority:</Text>
            <View style={{...styles.box, flexDirection: "row", padding: 15, borderColor:textColor}}>
                <Pressable
                    style={{...styles.box, backgroundColor: "red", borderColor:textColor}}
                    onPress={() => setColor("red")}>
                </Pressable>
                <Pressable
                    style={{...styles.box, backgroundColor: "blue", borderColor:textColor}}
                    onPress={() => setColor("blue")}>
                </Pressable>
                <Pressable
                    style={{...styles.box, backgroundColor: "green", borderColor:textColor}}
                    onPress={() => setColor("green")}>
                </Pressable>
            </View>
            <Pressable style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveText}>Save Task</Text>
            </Pressable>
        </View>
    )

}

const styles = StyleSheet.create({
    screen: { flex: 1, margin: 10},
    name: { fontSize: 30, fontWeight: "bold"},
    discription: { fontSize: 20},
    deadLine:{ fontSize: 20 },
    box: {
        flexDirection: "col",
        alignItems: "left",
        gap: 14,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
    },
    header:{
        fontSize: 30
    },
    saveButton: {
        backgroundColor: "#55a971",
        padding: 16,
        borderRadius: 10,
        alignItems: "left",
        marginTop: 20,
    },
    saveText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
})