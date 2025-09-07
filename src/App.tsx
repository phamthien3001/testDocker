import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import { Container, Typography } from "@mui/material";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Container maxWidth="sm" style={{ marginTop: "2rem" }}>
        <Typography variant="h4" gutterBottom>
          My Todo App
        </Typography>
        <TodoForm />
        <TodoList />
      </Container>
    </QueryClientProvider>
  );
}

export default App;
