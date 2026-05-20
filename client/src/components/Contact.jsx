import { useState } from "react";
import axios from "axios";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/api/contact",
        formData
      );

      setSuccess(response.data.message);

      setFormData({
        name: "",
        email: "",
        message: ""
      });

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <section
      id="contact"
      className="bg-black text-white py-24 px-6"
    >

      <div className="max-w-4xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Contact Me
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700 outline-none"
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700 outline-none"
          ></textarea>

          <button
            type="submit"
            className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300"
          >

            Send Message

          </button>

          {success && (
            <p className="text-green-400">
              {success}
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;