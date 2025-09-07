import { useForm } from "react-hook-form";
import { TextField, Button } from "@mui/material";

interface FormData {
  title: string;
}

export default function TodoForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("New Todo:", data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", gap: 8 }}>
      <TextField label="New Task" {...register("title", { required: true })} />
      <Button type="submit" variant="contained">
        Add
      </Button>
    </form>
  );
}
