"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-700">
          ChurchAssist
        </Link>
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-lg font-medium">
          <Link href="/">Home</Link>
          <Link href="/songs">Songs</Link>
          <Link href="/ppt">PPT</Link>
          <Link href="/software">Software</Link>
          <Link href="/tutorials">Tutorials</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 flex flex-col gap-4 text-lg">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/songs" onClick={() => setOpen(false)}>Songs</Link>
          <Link href="/ppt" onClick={() => setOpen(false)}>PPT</Link>
          <Link href="/software" onClick={() => setOpen(false)}>Software</Link>
          <Link href="/tutorials" onClick={() => setOpen(false)}>Tutorials</Link>
          <Link href="/blog" onClick={() => setOpen(false)}>Blog</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
}