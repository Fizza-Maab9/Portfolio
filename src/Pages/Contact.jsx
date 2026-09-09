import "./Contact.css";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const whatsappMessage = `Hello Fizza,

Name: ${name}
Email: ${email}
Message: ${message}`;

    const whatsappURL =
      `https://wa.me/923417194113?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="contact-section" id="contact">

      {/* HEADER */}
      <div className="contact-header">
        <p className="contact-label">GET IN TOUCH</p>

        <h1>
          Contact <span>Me</span>
            </h1>

        <div className="contact-line"></div>

        <p className="contact-intro">
          Have a project in mind or want to work together?
          Feel free to get in touch with me...
        </p>
      </div>


      {/* MAIN CONTACT AREA */}
      <div className="contact-container">

        {/* LEFT SIDE - IMAGE */}
        <div className="contact-left">

          <div className="contact-image-box">
            <div className="contact-image-glow"></div>

            <img
              src="/contact.png"
              alt="Fizza"
              className="contact-image"
            />
          </div>

          <div className="contact-info">
            <p className="contact-small-title">
              LET'S CONNECT
            </p>

            <h2>
              Let's Work <span>Together</span>
            </h2>

            <p className="contact-intro">
              I'm always open to discussing new projects,
              creative ideas or opportunities. Let's create
              something amazing together...
            </p>
          </div>

        </div>


        {/* RIGHT SIDE - FORM */}
        <div className="contact-form-wrapper">

          <div className="form-heading">
            <p>SEND A MESSAGE</p>

            <h2>
              Send Me a <span>Message</span>
            </h2>
          </div>


          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="input-group">
              <label htmlFor="name">
                Your Name
              </label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter Your Name"
                required
              />
            </div>


            <div className="input-group">
              <label htmlFor="email">
                Your Email
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter Your Email"
                required
              />
            </div>


            <div className="input-group">
              <label htmlFor="message">
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Write Your Message..."
                required
              ></textarea>
            </div>


            <button
              type="submit"
              className="contact-submit"
            >
              Send via WhatsApp
              <span>→</span>
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;