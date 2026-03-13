import DraggableFlatList from "react-native-draggable-flatlist";

<DraggableFlatList
  data={todos}
  keyExtractor={(item) => item.id}
  renderItem={({ item, drag }) => <TodoItem todo={item} onLongPress={drag} />}
  onDragEnd={({ data }) => setTodos(data)}
/>;
