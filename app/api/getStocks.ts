export const getStocks = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/high-dividend`);

  if (!res.ok) {
    throw new Error('High Dividend verisi alınamadı');
  }

  const result = res.json();
  const stocks = result.then((item) => item.map((item: any) => item.ticker));
  console.log(stocks);
  return stocks;
};