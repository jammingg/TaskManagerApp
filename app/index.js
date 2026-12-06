import { StatusBar } from 'expo-status-bar';
import { Link, router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useState} from "react";
import { TASKS} from "../data/tasks";
import { useTheme } from "../context/ThemeContext";


export default function HomeScreen() {
    const [tasks, setTasks] = useState(TASKS);
    const { background, textColor } = useTheme();

    const inCompleteTasks = tasks.filter(task => !task.completed);
    const completeTasks = tasks.filter(task => task.completed);

    // change the complete status
    function toggleTask(id) {
        setTasks(tasks.map((task) =>
            task.id === id? { ...task, completed: !task.completed } : task
        ));
    }  

    // delete task
    function deleteTask(id) {
        setTasks(tasks.filter((task) =>
            task.id !== id
        ));
    }  


	return (
		<View style={{...styles.screen, backgroundColor: background}}>

            <Pressable style={styles.addButton} onPress={()=>router.push(`task/new`)}>
                <Text style={styles.addButtonText}>+ Add Task</Text>
            </Pressable>

            <FlatList
                style={styles.list}
			    data={inCompleteTasks}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => {
                    return (
                        <View>
                            <Pressable style={{...styles.row, borderLeftColor: item.color} } >
                                <Pressable onPress={() => toggleTask(item.id)}>
                                    <Text>
                                        {item.completed? '✅' : '🔲'}
                                    </Text>
                                </Pressable>
                                <Pressable onPress={() => deleteTask(item.id)}>
                                    <Text>🚮</Text>
                                </Pressable>
                                
                                <Link href={`/task/${item.id}`} asChild>     
                                    <Pressable style={styles.taskContent}>
                                        <View style={styles.taskInfo}>
                                            <Text style={{...styles.taskName, color:textColor}}>{item.name}</Text>
                                            <Text style={styles.deadLine}>{item.deadLine}</Text>
                                        </View>

                                        <Text style={{...styles.description, color:textColor}}>
                                            {item.description}
                                        </Text>
                                    </Pressable> 
                                </Link>
                            </Pressable>
                        </View>
                    );
                }}
            />
            <Text style={{...styles.header, color:textColor}}>Completed:</Text>
            <FlatList 
                style={styles.list}
                data={completeTasks}
                keyExtractor={(task) => task.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => {
                    return (
                        <View>
                            <Pressable style={{...styles.row, borderLeftColor: item.color} } >
                                <Pressable onPress={() => toggleTask(item.id)}>
                                    <Text>
                                        {item.completed? '✅' : '🔲'}
                                    </Text>
                                </Pressable>
                                <Pressable onPress={() => deleteTask(item.id)}>
                                    <Text>🚮</Text>
                                </Pressable>
                            
                                <Link href={`/task/${item.id}`} asChild>     
                                    <Pressable style={styles.taskContent}>
                                        <View style={[styles.completedText, styles.taskInfo]}>
                                            <Text style={{...styles.taskName, color:textColor}}>{item.name}</Text>
                                            <Text style={styles.deadLine}>{item.deadLine}</Text>
                                        </View>

                                        <Text style={[styles.completedText, styles.description]}>
                                            {item.description}
                                        </Text>
                                    </Pressable> 
                                </Link>
                            </Pressable>
                        </View>
                    );
                }}
            />
		</View>
	);

     
}

const styles = StyleSheet.create({
    screen: { flex: 1, margin: 10},
    list: { padding: 10, gap: 10},
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        padding: 16,
        borderRadius: 12,
        borderLeftWidth: 6,
        borderWidth: 1,
        borderColor: "black",
    },
    completedText: {
    textDecorationLine: "line-through",
    color: "gray",
    },
    header:{
        fontSize: 30,
        marginTop: 50
    },
    list: {
        flexGrow: 0, 
        maxHeight: 500
    },
    taskContent: {
        margin: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    taskInfo: {
        flex: 1,
        flexDirection: "column",
        gap: 10,
    },
    taskName: {
        fontSize: 20,
        fontWeight: "bold",
    },
    deadLine: {
        fontSize: 14,
        color: "gray",
    },
    description: {
        margin: 10,
        fontSize: 16,
    },
    addButton: {
        backgroundColor: "#55a971",
        padding: 16,
        borderRadius: 10,
        alignItems: "left",
        marginBottom: 20,
    },
    addButtonText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },

});