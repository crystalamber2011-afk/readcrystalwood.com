export default function ContactForm() {
  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      action="/thank-you"
      className="space-y-6"
    >
      <input type="hidden" name="form-name" value="contact" />
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-phantom-violet">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full rounded-lg border border-phantom-violet/30 bg-white px-4 py-2 text-phantom-violet placeholder-phantom-violet/50 focus:border-steel-blue focus:outline-none focus:ring-2 focus:ring-steel-blue/30"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-phantom-violet">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full rounded-lg border border-phantom-violet/30 bg-white px-4 py-2 text-phantom-violet placeholder-phantom-violet/50 focus:border-steel-blue focus:outline-none focus:ring-2 focus:ring-steel-blue/30"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-phantom-violet">
          Project & timeline
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-lg border border-phantom-violet/30 bg-white px-4 py-2 text-phantom-violet placeholder-phantom-violet/50 focus:border-steel-blue focus:outline-none focus:ring-2 focus:ring-steel-blue/30"
          placeholder="Brief description of your project and timeline..."
        />
      </div>
      <button
        type="submit"
        className="rounded-lg bg-steel-blue px-8 py-3 font-medium text-white transition-colors hover:bg-blueberry focus:outline-none focus:ring-2 focus:ring-steel-blue focus:ring-offset-2"
      >
        Send message
      </button>
    </form>
  );
}
