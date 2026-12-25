import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
  StatusBar,
  Platform,
  Keyboard,
} from "react-native";

import TaskRow from "./src/components/TaskRow";

import {
  initDatabase,
  getTasks,
  addTask,
  updateTask,
  toggleTask,
  deleteTask,
} from "./src/db/tasksDb";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [keyword, setKeyword] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    startApp();
  }, []);

  const startApp = async () => {
    try {
      setLoading(true);
      setError("");

      await initDatabase();
      const data = await getTasks();

      setTasks(data);
    } catch (err) {
      console.error("SQLite error:", err);
      setError(err.message || "Không thể khởi tạo SQLite.");
    } finally {
      setLoading(false);
    }
  };

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
      setError("");
    } catch (err) {
      setError(err.message || "Không thể tải danh sách.");
    }
  };

  const showMessage = (message) => {
    if (Platform.OS === "web") {
      window.alert(message);
    } else {
      Alert.alert("Thông báo", message);
    }
  };

  const handleSave = async () => {
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      showMessage("Vui lòng nhập tên công việc!");
      return;
    }

    if (cleanTitle.length > 150) {
      showMessage("Tên công việc không được quá 150 ký tự!");
      return;
    }

    try {
      setSaving(true);

      if (editingId !== null) {
        await updateTask(editingId, cleanTitle);
      } else {
        await addTask(cleanTitle);
      }

      setTitle("");
      setEditingId(null);
      Keyboard.dismiss();

      await loadTasks();
    } catch (err) {
      showMessage("Không thể lưu công việc.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task) => {
    setTitle(task.title);
    setEditingId(task.id);
  };

  const handleCancelEdit = () => {
    setTitle("");
    setEditingId(null);
  };

  const handleToggle = async (task) => {
    try {
      await toggleTask(task.id, task.completed !== 1);
      await loadTasks();
    } catch (err) {
      showMessage("Không thể cập nhật công việc.");
    }
  };

  const handleDelete = (task) => {
    const removeTask = async () => {
      try {
        await deleteTask(task.id);

        if (editingId === task.id) {
          handleCancelEdit();
        }

        await loadTasks();
      } catch (err) {
        showMessage("Không thể xóa công việc.");
      }
    };

    if (Platform.OS === "web") {
      if (window.confirm(`Bạn có muốn xóa "${task.title}" không?`)) {
        removeTask();
      }
    } else {
      Alert.alert(
        "Xác nhận xóa",
        `Bạn có muốn xóa "${task.title}" không?`,
        [
          { text: "Hủy", style: "cancel" },
          {
            text: "Xóa",
            style: "destructive",
            onPress: removeTask,
          },
        ]
      );
    }
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(keyword.trim().toLowerCase())
  );

  const completedCount = tasks.filter(
    (task) => task.completed === 1
  ).length;

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#16A085" />
        <Text style={styles.loadingText}>Đang khởi tạo SQLite...</Text>
      </View>
    );
  }

  if (error && tasks.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Không thể mở cơ sở dữ liệu</Text>
        <Text style={styles.errorText}>{error}</Text>

        <TouchableOpacity style={styles.retryButton} onPress={startApp}>
          <Text style={styles.retryText}>Thử lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#142D4E" barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.smallTitle}>MY PRODUCTIVITY</Text>
        <Text style={styles.headerTitle}>Task Manager</Text>
        <Text style={styles.subtitle}>
          Lập kế hoạch và hoàn thành công việc mỗi ngày.
        </Text>

        <View style={styles.statistics}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{tasks.length}</Text>
            <Text style={styles.statLabel}>Tổng công việc</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{completedCount}</Text>
            <Text style={styles.statLabel}>Đã hoàn thành</Text>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.sectionTitle}>
          {editingId !== null ? "SỬA CÔNG VIỆC" : "THÊM CÔNG VIỆC"}
        </Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Nhập tên công việc..."
            placeholderTextColor="#9AA6B2"
            maxLength={150}
            returnKeyType="done"
            onSubmitEditing={handleSave}
          />

          <TouchableOpacity
            style={styles.addButton}
            onPress={handleSave}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.addButtonText}>
                {editingId !== null ? "Lưu sửa" : "+ Thêm"}
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {editingId !== null && (
          <TouchableOpacity onPress={handleCancelEdit}>
            <Text style={styles.cancelText}>Hủy chỉnh sửa</Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.sectionTitle, { marginTop: 25 }]}>
          DANH SÁCH CÔNG VIỆC
        </Text>

        <TextInput
          style={styles.searchInput}
          value={keyword}
          onChangeText={setKeyword}
          placeholder="Tìm kiếm công việc..."
          placeholderTextColor="#9AA6B2"
        />

        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TaskRow
              task={item}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>📝</Text>
              <Text style={styles.emptyTitle}>
                {keyword.trim()
                  ? "Không tìm thấy công việc"
                  : "Chưa có công việc nào"}
              </Text>
              <Text style={styles.emptyText}>
                {keyword.trim()
                  ? "Thử từ khóa khác nhé."
                  : "Hãy thêm công việc đầu tiên của bạn!"}
              </Text>
            </View>
          }
        />

        <Text style={styles.footer}>
          TASK MANAGER • SQLITE DATABASE
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FA",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
    backgroundColor: "#F3F6FA",
  },
  loadingText: {
    color: "#607080",
    marginTop: 12,
  },
  errorTitle: {
    color: "#C0392B",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  errorText: {
    color: "#C0392B",
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: "#16A085",
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  retryText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  header: {
    backgroundColor: "#142D4E",
    paddingTop: Platform.OS === "android" ? 45 : 60,
    paddingHorizontal: 24,
    paddingBottom: 28,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  smallTitle: {
    color: "#65D6B5",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 8,
  },
  subtitle: {
    color: "#C5D2E0",
    fontSize: 13,
    marginTop: 7,
  },
  statistics: {
    flexDirection: "row",
    backgroundColor: "#203D60",
    borderRadius: 15,
    marginTop: 23,
    paddingVertical: 15,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    color: "#65D6B5",
    fontSize: 23,
    fontWeight: "bold",
  },
  statLabel: {
    color: "#D3DFEA",
    fontSize: 11,
    marginTop: 4,
  },
  divider: {
    width: 1,
    backgroundColor: "#49617B",
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 22,
  },
  sectionTitle: {
    color: "#34495E",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
    marginBottom: 12,
  },
  form: {
    flexDirection: "row",
  },
  input: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E7EF",
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#263445",
    marginRight: 9,
  },
  addButton: {
    backgroundColor: "#16A085",
    paddingHorizontal: 17,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 80,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  cancelText: {
    color: "#D35454",
    textAlign: "right",
    marginTop: 8,
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E7EF",
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
    color: "#263445",
  },
  list: {
    paddingBottom: 12,
    flexGrow: 1,
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 45,
  },
  emptyIcon: {
    fontSize: 35,
    marginBottom: 12,
  },
  emptyTitle: {
    color: "#34495E",
    fontSize: 15,
    fontWeight: "bold",
  },
  emptyText: {
    color: "#8A98A8",
    fontSize: 12,
    marginTop: 7,
    textAlign: "center",
  },
  footer: {
    textAlign: "center",
    color: "#A3AFBA",
    fontSize: 9,
    letterSpacing: 1,
    paddingVertical: 10,
  },
});