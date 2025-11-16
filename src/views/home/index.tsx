"use client";

import { useState } from "react";
import { Sun, Moon, TrendingUp, DollarSign, Search } from "lucide-react";
import Hero from "../../components/Hero";
import DividendChampions from "@/src/components/DividendChampions";
import {
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
} from "@mui/material";
import Chart from "@/src/components/Chart";
import HasEnoughYearsDividend from "@/src/components/HasEnoughYearsDividend";

function HomeView({ highDividend, dividendHistoryAll }: any) {
  const [selectedStock, setSelectedStock] = useState("TUPRS");

  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  console.log(dividendHistoryAll);

  return (
    <div
      className={`min-h-screen ${darkMode ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <nav className="bg-white dark:bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                Temettü Yatırımı
              </span>
            </div>
            <div className="flex items-center">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {darkMode ? (
                  <Sun className="h-5 w-5 text-gray-300" />
                ) : (
                  <Moon className="h-5 w-5 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <Hero />
      <Container sx={{ my: 4 }}>
        <h2 className="text-center mb-4 text-4xl font-semibold">
          Yıllara Göre Hisse Temettü Verimi
        </h2>
        <Paper sx={{ px: 2 }}>
          <div className="mb-4 flex justify-end">
            <FormControl
              variant="outlined"
              size="small"
              sx={{ minWidth: 120, py: 2 }}
            >
              <Select
                value={selectedStock}
                onChange={(e) => setSelectedStock(e.target.value)}
              >
                {dividendHistoryAll.map((item: any) => (
                  <MenuItem key={item.stock} value={item.stock}>
                    {item.stock}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
          <Chart
            dividendHistoryAll={dividendHistoryAll}
            selectedStock={selectedStock}
          />
        </Paper>
      </Container>

      <Container sx={{ my: 4 }}>
        <HasEnoughYearsDividend data={dividendHistoryAll} />
      </Container>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DividendChampions highDividend={highDividend} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="flex items-center mb-4">
              <TrendingUp className="h-6 w-6 text-green-500" />
              <h3 className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
                Highest Yield
              </h3>
            </div>
            {/* Content will be added here */}
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="flex items-center mb-4">
              <h3 className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
                Consistent Growth
              </h3>
            </div>
            {/* Content will be added here */}
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="flex items-center mb-4">
              <DollarSign className="h-6 w-6 text-purple-500" />
              <h3 className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
                Regular Payers
              </h3>
            </div>
            {/* Content will be added here */}
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomeView;
