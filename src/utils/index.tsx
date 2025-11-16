export const hasEnoughYears = (data: any) => {
  const currentYear = new Date().getFullYear(); // 2025
  const last10Years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  const years = data.map((row: any) => parseInt(row[0].split("-")[2], 10));

  const count = years.filter((y: any) => last10Years.includes(y)).length;

  return count >= 8;
};
