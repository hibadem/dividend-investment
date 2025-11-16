import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

export default function HighDividend({ data }: any) {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Sembol</TableCell>
            <TableCell>Bölünmüş Verim %</TableCell>
            <TableCell>Fiyat</TableCell>
            <TableCell>Değişim</TableCell>
            <TableCell>Hacim</TableCell>
            <TableCell>Bağ Hacim</TableCell>
            <TableCell>Piyasa Değeri</TableCell>
            <TableCell>FKO</TableCell>
            <TableCell>EPS Seyreltilmiş</TableCell>
            <TableCell>EPS Seyreltilmiş Büyüme</TableCell>
            <TableCell>Temettü Getirisi %</TableCell>
            <TableCell>Sektör</TableCell>
            <TableCell>Analist Değerlendirmesi</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data &&
            data?.length > 0 &&
            [...data]
              .sort(
                (a, b) =>
                  parseFloat(b.dividendYieldTTM) -
                  parseFloat(a.dividendYieldTTM)
              )
              .map((row: any) => (
                <TableRow
                  key={row.ticker}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {row.ticker}
                  </TableCell>
                  <TableCell align="right">
                    {row.dividendYieldForward}
                  </TableCell>
                  <TableCell align="right">{row.price}</TableCell>
                  <TableCell align="right">{row.changePercent}</TableCell>
                  <TableCell align="right">{row.volume}</TableCell>
                  <TableCell align="right">{row.relativeVolume}</TableCell>
                  <TableCell align="right">{row.marketCap}</TableCell>
                  <TableCell align="right">{row.peRatio}</TableCell>
                  <TableCell align="right">{row.epsDiluted}</TableCell>
                  <TableCell align="right">{row.epsGrowth}</TableCell>
                  <TableCell align="right">{row.dividendYieldTTM}</TableCell>
                  <TableCell align="right">{row.sector}</TableCell>
                  <TableCell align="right">{row.analystRating}</TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
