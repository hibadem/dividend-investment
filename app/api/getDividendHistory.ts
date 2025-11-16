export const getDividendHistory = async ({ stock }: { stock: string}) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dividend/${stock}`);

  if (!res.ok) {
    throw new Error('High Dividend verisi alınamadı');
  }

  return res.json();
};