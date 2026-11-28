import { Table, TableBody, TableHeader } from "@/shared/ui/Table";

export const AdminTable = ({ data }: { data: any[] }) => {
  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  return (
    <Table>
      <TableHeader cells={columns} />
      <TableBody data={data} cells={columns}></TableBody>
    </Table>
  );
};
