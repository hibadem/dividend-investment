export const getHighDividendData = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/high-dividend`);

  if (!res.ok) {
    throw new Error('High Dividend verisi alınamadı');
  }

  return res.json();
};