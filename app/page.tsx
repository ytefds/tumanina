export default function Home() {
  return (
    <main dir="rtl" className="min-h-screen flex flex-col items-center justify-center bg-white text-center gap-6">
      <h1 className="text-4xl font-bold text-green-700">طمأنينة</h1>
      <p className="text-gray-600">اذكر الله واطمئن</p>

      <div className="flex flex-col gap-4 w-64">
    <div className="flex flex-col gap-4 w-64">
  <a
    href="/adhkar/morning"
    className="bg-green-600 text-white py-3 rounded-xl text-lg"
  >
    🌅 أذكار الصباح
  </a>

  <a
    href="/adhkar/evening"
    className="bg-green-600 text-white py-3 rounded-xl text-lg"
  >
    🌆 أذكار المساء
  </a>
</div>
<a
  href="/about"
  className="text-sm text-gray-500 underline mt-6"
>
  عن المشروع
</a>


      </div>
    </main>
  );
}
