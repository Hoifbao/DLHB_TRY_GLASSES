import { useState } from "react";
import dataGlasses from "./dataGlasses.json";

export default function ExampleGlasses() {
  // State lưu kính đang được chọn (null = chưa chọn kính nào)
  const [glasses, setGlasses] = useState(null);

  // Xử lý khi click vào 1 kính trong danh sách
  const handleChangeGlasses = (item) => {
    setGlasses(item);
  };

  // Dùng map để render danh sách kính
  const renderListGlasses = () => {
    return dataGlasses.map((item) => {
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => handleChangeGlasses(item)}
          className={`rounded border-2 p-2 transition hover:border-blue-500 ${
            glasses?.id === item.id ? "border-blue-600" : "border-gray-200"
          }`}
        >
          <img src={item.url} alt={item.name} className="w-full" />
        </button>
      );
    });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/glassesImage/background.jpg')" }}
    >
      <div className="min-h-screen bg-black/50">
        <header className="bg-black/60 py-6 text-center">
          <h1 className="text-2xl font-bold uppercase text-white">
            Try Glasses App Online
          </h1>
        </header>

        <main className="container mx-auto px-4 py-10">
          <div className="flex flex-wrap justify-center gap-10">
            {/* Model đeo kính đã chọn */}
            <div className="relative w-72">
              <img
                src="/glassesImage/model.jpg"
                alt="model"
                className="w-full"
              />
              {glasses && (
                <>
                  <img
                    src={glasses.url}
                    alt={glasses.name}
                    className="absolute left-1/2 top-[26%] w-[52%] -translate-x-1/2 opacity-80"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-orange-200/80 p-3 text-left">
                    <h2 className="font-bold text-purple-800">
                      {glasses.name}
                    </h2>
                    <p className="font-semibold text-green-700">
                      ${glasses.price}
                    </p>
                    <p className="text-sm text-gray-800">{glasses.desc}</p>
                  </div>
                </>
              )}
            </div>

            {/* Model gốc để so sánh */}
            <div className="w-72">
              <img
                src="/glassesImage/model.jpg"
                alt="model"
                className="w-full"
              />
            </div>
          </div>

          {/* Danh sách kính */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-4 rounded-lg bg-white p-6 md:grid-cols-6">
            {renderListGlasses()}
          </div>
        </main>
      </div>
    </div>
  );
}
