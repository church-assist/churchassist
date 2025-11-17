import Link from "next/link";
export default function SongCard({
  title,
  description,
  link,
}: {
  title: string;
  description: string;
  link: string;
}) {
  return (
    <Link
      href={link}
      className="bg-white rounded-xl shadow hover:shadow-lg p-6 transition border"
    >
      <h3 className="text-2xl font-semibold mb-2">{title}</h3>
      <p className="opacity-70">{description}</p>
    </Link>
  );
}