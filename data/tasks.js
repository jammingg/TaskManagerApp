export const TASKS = [
	{ id: "1", name: "name-task1", color:"red", deadLine:"2026-12-31", description:"This is task1 description." , completed: false},
	{ id: "2", name: "name-task2", color:"blue", deadLine:"2026-12-31", description:"This is task2 description.", completed: true},
	{ id: "3", name: "name-task3", color:"green", deadLine:"2026-12-31", description:"This is task3 description.", completed: false},
	{ id: "4", name: "name-task4", color:"red", deadLine:"2026-12-31", description:"This is task4 description.", completed: false},
	{ id: "5", name: "name-task5", color:"red", deadLine:"2026-12-31", description:"This is task5 description.", completed: true},
	{ id: "6", name: "name-task6", color:"blue", deadLine:"2026-12-31", description:"This is task6 description.", completed: false},
	{ id: "7", name: "name-task7", color:"green", deadLine:"2026-12-31", description:"This is task7 description.", completed: true},
	{ id: "11", name: "name-task1", color:"red", deadLine:"2026-12-31", description:"This is task1 description." , completed: false},
	{ id: "12", name: "name-task2", color:"blue", deadLine:"2026-12-31", description:"This is task2 description.", completed: true},
	{ id: "13", name: "name-task3", color:"green", deadLine:"2026-12-31", description:"This is task3 description.", completed: false},
	{ id: "14", name: "name-task4", color:"red", deadLine:"2026-12-31", description:"This is task4 description.", completed: false},
	{ id: "15", name: "name-task5", color:"red", deadLine:"2026-12-31", description:"This is task5 description.", completed: true},
	{ id: "16", name: "name-task6", color:"blue", deadLine:"2026-12-31", description:"This is task6 description.", completed: true},
	{ id: "17", name: "name-task7", color:"green", deadLine:"2026-12-31", description:"This is task7 description.", completed: false},
]

export function getTask(id) {

	return TASKS.find((task) => task.id === id);
}
