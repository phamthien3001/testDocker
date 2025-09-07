import { useQuery } from "@tanstack/react-query";
import { fetchTodos, Todo } from "../api/todoApi";
import { Checkbox, List, ListItem, ListItemText } from "@mui/material";

export default function TodoList() {
  const { data, isLoading, error } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading todos</p>;

  return (
    <List>
      {data?.map((todo) => (
        <ListItem key={todo.id}>
          <Checkbox checked={todo.done} />
          <ListItemText primary={todo.title} />
        </ListItem>
      ))}
    </List>
  );
}
