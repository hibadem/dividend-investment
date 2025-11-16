import HighDividend from "@/src/views/high-dividend";
import { getHighDividendData } from "../api/getHighDividend";

export default async function Page() {
  const data = await getHighDividendData();
  return <HighDividend data={data} />;
}
