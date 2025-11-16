import { Box, Typography } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { hasEnoughYears } from "../utils";

function countDividends(data: any[]): number {
  const currentYear = new Date().getFullYear(); // 2025
  const last10Years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  const years = data.map((row) => parseInt(row[0].split("-")[2], 10));
  return years.filter((y) => last10Years.includes(y)).length;
}

const HasEnoughYearsDividend = ({ data }: any) => {
  const rows = data.map((item: any, index: number) => {
    const count = countDividends(item.data);
    return {
      id: index,
      stock: item.stock,
      dividendCount: count,
      isEnough: hasEnoughYears(item.data),
    };
  });

  const columns: GridColDef[] = [
    { field: "stock", headerName: "Hisse", flex: 1 },
    { field: "dividendCount", headerName: "Son 10 Yılda Kaç Kez?", flex: 1 },
    {
      field: "isEnough",
      headerName: "Kriter Sağlıyor mu?",
      flex: 1,
      renderCell: (params) => (params.value ? "✅ Evet" : "❌ Hayır"),
    },
  ];

  return (
    <Box sx={{ height: 400, width: "100%" }}>
      <h2 className="text-center mb-4 text-4xl font-semibold">
        Son 10 Yılda En Az 8 Kez Temettü Veren Hisseler
      </h2>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[5, 10]}
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default HasEnoughYearsDividend;
