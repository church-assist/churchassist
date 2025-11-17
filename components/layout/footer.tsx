import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">ChurchAssist</h3>
          <p className="opacity-80">
            Tamil Christian Songs, Transliteration, PPT, Software & Worship Tools.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 opacity-90">
            <li><Link href="/songs">Songs</Link></li>
            <li><Link href="/ppt">PPT</Link></li>
            <li><Link href="/software">Software</Link></li>
            <li><Link href="/tutorials">Tutorials</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 opacity-90">
            <li><Link href="/contact">Contact Form</Link></li>
            <li><a href="https://instagram.com/church_assist" target="_blank">Instagram</a></li>
          </ul>
        </div>
      </div>
      <p className="text-center mt-8 opacity-70">
        © {new Date().getFullYear()} ChurchAssist. All rights reserved.
      </p>
    </footer>
  );
}