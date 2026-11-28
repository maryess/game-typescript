import { AdminTable } from "@/components/AdminTable";
import { useLoadTopics } from "@/entities/topic";

export const Admin = () => {
  const { curTopics } = useLoadTopics();
  return (
    <div>
      <AdminTable data={curTopics} />
    </div>
  );
};
