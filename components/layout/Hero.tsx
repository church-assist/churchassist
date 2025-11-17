export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-24 px-6 text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        ChurchAssist — Tamil Christian Songs & Worship Tools
      </h1>
      <p className="text-lg md:text-2xl opacity-90 max-w-3xl mx-auto">
        Lyrics • Transliteration • Worship Slides • Free Church Software • Blogs • Tutorials
      </p>
      <div className="mt-8">
        <input
          type="text"
          placeholder="Search Tamil songs, transliteration, PPT templates..."
          className="w-full md:w-1/2 px-6 py-3 text-black rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
}