import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

interface Task {
  id: number;
  name: string;
}

export default function TodoList() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      name: "Update API Login",
    },
    {
      id: 2,
      name: "Update API Register",
    },
  ]);
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = () => {
    const newTask: Task = {
      id: Math.ceil(Math.random() * 10000),
      name: inputValue,
    };

    // Cập nhật state có giá trị là 1 mảng
    setTasks([...tasks, newTask]);

    // Clean giá trị trong input
    setInputValue("");

    Alert.alert("Thành công", "Thêm mới công việc thành công.");
  };

  // Hàm xóa công việc
  const handleDelete = (id: number) => {
    // Lọc ra những công việc có id khác với id cần xóa
    const filterTasks = tasks.filter((task) => task.id !== id);

    // Cập nhật state có giá trị là 1 mảng
    setTasks(filterTasks);

    Alert.alert("Thành công", "Xóa công việc thành công.");
  };
  return (
    <View>
      <View style={styles.formContainer}>
        <TextInput
          value={inputValue}
          onChangeText={(value) => setInputValue(value)}
          style={styles.textInput}
          placeholder="Nhập tên công việc"
        />
        <Button onPress={handleSubmit} title="Thêm" />
      </View>

      <View style={styles.taskLisk}>
        {tasks.map((task) => (
          <View key={task.id} style={styles.taskItem}>
            <Text style={styles.taskName}>{task.name}</Text>
            <View>
              <Button
                onPress={() => handleDelete(task.id)}
                title="Xóa"
                color={"red"}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    display: "flex",
    flexDirection: "row",
    margin: 20,
    gap: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#dadada",
    flex: 1,
    paddingHorizontal: 16,
  },
  taskLisk: {
    marginHorizontal: 20,
    gap: 16,
  },
  taskItem: {
    borderWidth: 1,
    borderColor: "#dadada",
    padding: 12,
    borderRadius: 8,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  taskName: {},
});
