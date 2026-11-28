import { server } from "@/api";
import type { CreateTopic } from "../dto/create-topic.dto";

export const topic = (data?: CreateTopic) => {
  return {
    getAll: async () => await server.get("/topic"),
    // create: server.post("/topic", data),
  };
};
