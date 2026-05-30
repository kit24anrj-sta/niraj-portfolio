export default function Contact() {
    return (
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center px-6 py-24"
      >
        <div className="max-w-3xl w-full">
  
          <h2 className="text-5xl font-bold mb-6">
            Let's Work Together
          </h2>
  
          <p className="text-gray-400 mb-10">
            Have a project, internship opportunity, or collaboration in mind?
            Send me a message.
          </p>
  
          <form className="space-y-6">
  
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
            />
  
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
            />
  
            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
            />
  
            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition"
            >
              Send Message
            </button>
  
          </form>
  
        </div>
      </section>
    );
  }