import { DataGrid } from '@/components/common/DataGrid';
import { IllustratedEmpty } from '@/components/common/IllustratedEmpty';
import { useBoardsQuery, useNavigation } from '@/components/hooks';
import { BoardsTable } from './BoardsTable';

export function BoardsDataTable() {
  const { teamId } = useNavigation();
  const query = useBoardsQuery({ teamId });

  return (
    <DataGrid
      query={query}
      allowSearch={true}
      autoFocus={false}
      allowPaging={true}
      renderEmpty={() => <IllustratedEmpty kind="reports" />}
    >
      {({ data }) => <BoardsTable data={data} />}
    </DataGrid>
  );
}
