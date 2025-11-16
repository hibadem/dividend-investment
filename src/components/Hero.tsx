import React from "react";
import { TrendingUp, DollarSign, LineChart } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="bg-gradient-to-r from-green-600 to-green-800 dark:from-green-800 dark:to-green-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            BIST Temettü Analizi
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-blue-100 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Son 10 yılda düzenli temettü ödeyen BIST şirketlerini analiz edin.
            Kapsamlı araçlarımızla bilinçli yatırım kararları alın.
          </p>
          <div className="mt-8 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
            <div className="rounded-md shadow">
              <Link
                href="/high-dividend"
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-green-700 bg-white hover:bg-green-50 md:py-4 md:text-lg md:px-10"
              >
                <TrendingUp className="h-5 w-5 mr-2" />
                En Yüksek Temettü Verimi Sahip Hisseler
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-lg">
            <DollarSign className="h-8 w-8 text-blue-200 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Düzenli Temettü
            </h3>
            <p className="text-blue-100">
              Son 10 yılda en az 8 kez temettü ödeyen şirketleri inceleyin.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-lg">
            <TrendingUp className="h-8 w-8 text-blue-200 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Temettü Büyümesi
            </h3>
            <p className="text-blue-100">
              Yıllık temettü artış oranlarını ve büyüme trendlerini analiz edin.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-lg">
            <LineChart className="h-8 w-8 text-blue-200 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Detaylı Grafikler
            </h3>
            <p className="text-blue-100">
              Temettü verimi ve fiyat ilişkisini interaktif grafiklerle
              inceleyin.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
