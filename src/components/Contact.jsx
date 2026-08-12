function Contact() {
  return (
    <section className="page contact-page">

      <div className="section-badge">
        💌 Get In Touch
      </div>

      <h1 className="section-title">
        Contact <span>Us</span>
      </h1>

      <p className="section-text">
        Have a question? We would love to hear from you.
      </p>

      <form className="contact-form">

        <div className="input-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
          />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <div className="input-group">
          <label>Message</label>
          <textarea
            placeholder="Write your message..."
          ></textarea>
        </div>

        <button type="submit">
          Send Message 🚀
        </button>

      </form>

    </section>
  );
}

export default Contact;