import { useEffect, useState } from "react";
import type { Topic } from "../model/types";
import { topic } from "./topic";

export const useLoadTopics = () => {
  const { getAll } = topic();
  const [curTopics, setCurTopics] = useState<Topic[]>([]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await getAll();
        if (!cancelled) setCurTopics(res.data);
      } catch (err) {
        console.error("Ошибка загрузки топиков:", err);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return { curTopics };
};
