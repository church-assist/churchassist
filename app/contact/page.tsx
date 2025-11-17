export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      <div className="bg-white rounded-xl shadow p-8 space-y-6">
        <p className="opacity-80">
          For collaborations, song submissions, or issues, fill out the form below.
        </p>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border p-3 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border p-3 rounded"
          />
          <textarea
            placeholder="Your Message"
            className="border p-3 rounded h-32"
          />
          <button
            type="submit"
            className="bg-blue-700 text-white py-3 rounded-xl text-lg font-semibold"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}