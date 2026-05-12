import React, { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Text,
  TextInput,
  View
} from "react-native";

type Task = {
  id: string;
  task: string;
};

export default function Index() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = () => {
    const t = task;

    if (t == "") {
      Alert.alert("Enter Task");
      return;
    }

    const taskkk: Task = {
      id: Date.now().toString(),
      task: t,
    };

    setTasks([...tasks, taskkk]);
    setTask("");
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  return (
    <View style={{ flex: 1, marginTop: 100 }}>
      <Text> TODO APP</Text>

      <View style={{ margin: 10, padding: 10, gap: 10 }}>
        <TextInput
          style={{ borderColor: "grey" }}
          placeholder="Enter The Task"
          value={task}
          onChangeText={setTask}
        />
        <Button title="Add Task" onPress={addTask} />
      </View>

      <FlatList
        style={{ padding: 10, margin: 10, gap: 10 }}
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text> {item.task}</Text>
            <Button title="Delete" onPress={() => deleteTask(item.id)} />
          </View>
        )}
      ></FlatList>
    </View>
  );
}
