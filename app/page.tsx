import HomeView from "@/src/views/home";
import "./globals.css";
import { getHighDividendData } from "./api/getHighDividend";
import { getStocks } from "./api/getStocks";
import { getDividendHistory } from "./api/getDividendHistory";
import { hasEnoughYears } from "@/src/utils";

export default async function Home() {
  const highDividend = await getHighDividendData();
  const stocks = await getStocks();
  const dividendHistory = await getDividendHistory({ stock: "TUPRS" });

  const dividendHistoryAll = await Promise.all(
    stocks.map(async (stock: string) => {
      const history = await getDividendHistory({ stock });
      return { stock, data: history };
    })
  );

  return (
    <HomeView
      highDividend={highDividend}
      dividendHistoryAll={dividendHistoryAll}
    />
  );
}
