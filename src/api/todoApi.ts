import axios from "axios";

export interface Todo {
  id: number;
  title: string;
  done: boolean;
}

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const fetchTodos = async (): Promise<Todo[]> => {
  const res = await api.get("/todos?_limit=5");
  return res.data;
};
