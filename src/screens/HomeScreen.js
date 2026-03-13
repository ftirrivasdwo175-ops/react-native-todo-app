import React from "react";
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useTodos } from "../hooks/useTodos";
import { useFilter } from "../hooks/useFilter";
import AddTodoForm from "../components/AddTodoForm";
import TodoItem from "../components/TodoItem";
import FilterBar from "../components/FilterBar";
import { useTheme } from "../context/ThemeContext";

const HomeScreen = () => {
  const { activeFilter, setFilter } = useFilter();
  const { todos, stats, addTodo, toggleTodo, deleteTodo, clearDone } =
    useTodos(activeFilter);

  const { dark, toggleTheme } = useTheme();

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: dark ? "#0F172A" : "#F8FAFC" }]}
    >
      <StatusBar barStyle={dark ? "light-content" : "dark-content"} />

      <View
        style={[
          styles.container,
          { backgroundColor: dark ? "#0F172A" : "#F8FAFC" },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: dark ? "#FFFFFF" : "#0F172A" }]}>
            My Todos
          </Text>

          <Text
            style={[styles.subtitle, { color: dark ? "#CBD5F5" : "#64748B" }]}
          >
            {stats.completed} dari {stats.total} selesai
          </Text>

          <Text
            onPress={toggleTheme}
            style={{ color: "#38BDF8", marginTop: 5 }}
          >
            Toggle Dark Mode
          </Text>
        </View>

        {/* Form tambah todo */}
        <AddTodoForm onAdd={addTodo} />

        {/* Filter bar */}
        <FilterBar
          activeFilter={activeFilter}
          onFilterChange={setFilter}
          stats={stats}
        />

        {/* Daftar todo */}
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TodoItem todo={item} onToggle={toggleTodo} onDelete={deleteTodo} />
          )}
          ListEmptyComponent={
            <Text
              style={[
                styles.emptyText,
                { color: dark ? "#94A3B8" : "#64748B" },
              ]}
            >
              Tidak ada todo{" "}
              {activeFilter !== "all" ? `dengan filter '${activeFilter}'` : ""}
            </Text>
          }
          showsVerticalScrollIndicator={false}
        />

        {/* Clear done button */}
        {stats.completed > 0 && (
          <Text
            style={[styles.clearBtn, { color: dark ? "#FBBF24" : "#F97316" }]}
            onPress={clearDone}
          >
            Hapus {stats.completed} item selesai
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1, padding: 20 },
  header: { marginBottom: 24, paddingTop: 8 },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 14,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 60,
    fontSize: 16,
  },

  clearBtn: {
    textAlign: "center",
    padding: 12,
    fontSize: 14,
  },
});

export default HomeScreen;
