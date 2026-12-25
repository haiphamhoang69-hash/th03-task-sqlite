import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function TaskRow({
  task,
  onToggle,
  onEdit,
  onDelete,
}) {
  const completed = task.completed === 1;

  return (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={() => onToggle(task)}
        style={[styles.checkbox, completed && styles.checked]}
      >
        {completed && <Text style={styles.check}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[styles.title, completed && styles.completed]}>
          {task.title}
        </Text>

        <Text style={styles.status}>
          {completed ? "Đã hoàn thành" : "Chưa hoàn thành"}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => onEdit(task)}
      >
        <Text style={styles.editText}>Sửa</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(task)}
      >
        <Text style={styles.deleteText}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5EAF0",
  },
  checkbox: {
    width: 25,
    height: 25,
    borderWidth: 2,
    borderColor: "#AAB7C4",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  checked: {
    backgroundColor: "#16A085",
    borderColor: "#16A085",
  },
  check: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  content: {
    flex: 1,
  },
  title: {
    color: "#263445",
    fontSize: 15,
    fontWeight: "600",
  },
  completed: {
    color: "#98A3AE",
    textDecorationLine: "line-through",
  },
  status: {
    color: "#8493A3",
    fontSize: 11,
    marginTop: 5,
  },
  editButton: {
    backgroundColor: "#EAF3FF",
    padding: 9,
    borderRadius: 8,
    marginLeft: 5,
  },
  editText: {
    color: "#2471A3",
    fontWeight: "bold",
    fontSize: 12,
  },
  deleteButton: {
    backgroundColor: "#FDECEC",
    padding: 9,
    borderRadius: 8,
    marginLeft: 6,
  },
  deleteText: {
    color: "#C0392B",
    fontWeight: "bold",
    fontSize: 12,
  },
});