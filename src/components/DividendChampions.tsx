"use client";

import {
  Box,
  Grid,
  Typography,
  MenuItem,
  Select,
  LinearProgress,
} from "@mui/material";
import { useState } from "react";

const data = {
  2025: [
    { code: "ISMEN", rate: 10.2 },
    { code: "TUPRS", rate: 8.5 },
    { code: "KTSKR", rate: 8.1 },
    { code: "PAGYO", rate: 7.4 },
    { code: "ULKER", rate: 6.3 },
    { code: "NTGAZ", rate: 6.1 },
    { code: "TOASO", rate: 5.7 },

    { code: "DOAS", rate: 10.1 },
    { code: "YGGYO", rate: 8.3 },
    { code: "AVPGY", rate: 8.0 },
    { code: "ULUFA", rate: 6.6 },
    { code: "AYGAZ", rate: 6.3 },
    { code: "MSGYO", rate: 6.1 },
    { code: "TRGYO", rate: 5.6 },
  ],
};

export default function DividendChampions({ highDividend }: any) {
  const [year, setYear] = useState(2025);

  const handleChange = (event: any) => {
    setYear(event.target.value);
  };

  const list = data[year];
  const half = Math.ceil(list.length / 2);
  const leftList = list.slice(0, half);
  const rightList = list.slice(half);

  const renderItem = (item: { code: string; rate: number }) => (
    <Box key={item.code} sx={{ mb: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography fontWeight="bold" color="primary">
          {item.code}
        </Typography>
        <Typography>%{item.rate}</Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={item.rate}
        sx={{
          height: 6,
          borderRadius: 5,
          backgroundColor: "#f0f0f0",
          "& .MuiLinearProgress-bar": {
            backgroundColor: "#c5c5c5",
          },
        }}
      />
    </Box>
  );

  return (
    <Box
      sx={{
        p: 3,
        backgroundColor: "#f9fbff",
        borderRadius: 2,
        maxWidth: 800,
        mx: "auto",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Temettü Verimi En Yüksek Hisseler - {year}
        </Typography>

        <Select size="small" value={year} onChange={handleChange}>
          <MenuItem value={2025}>2025</MenuItem>
          {/* Daha fazla yıl eklenecekse buraya eklenebilir */}
        </Select>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          {leftList.map(renderItem)}
        </Grid>
        <Grid item xs={12} sm={6}>
          {rightList.map(renderItem)}
        </Grid>
      </Grid>
    </Box>
  );
}
