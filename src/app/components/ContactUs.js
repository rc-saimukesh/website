"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaRegClock, FaEnvelope } from "react-icons/fa";
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram } from "react-icons/fi";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const contactDetails = [
    { icon: <FaMapMarkerAlt />, title: "Address", info: "Chennai-44" },
    // { icon: <FaPhoneAlt />, title: "Mobile", info: "(021) 789 345" },
    { icon: <FaRegClock />, title: "Availability", info: "Daily 09 am – 05 pm" },
    { icon: <FaEnvelope />, title: "Email", info: "rc.saimukesh@gmail.com" },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://hook.us2.make.com/aea6eup9ivqn3apyigy6746sd2qt51st", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-make-apikey": "saimukesh12345", // Replace with your actual API key
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        alert("Failed to send message. Try again later.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Something went wrong. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#F9FAFB] flex flex-col items-center py-20 px-4" id="Contact">
      {/* Header */}
      <div className="text-center mb-12 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
          Connect with Our Team
        </h1>
        <p className="text-gray-600">
          We’re here to help you with any questions or requests you may have. Whether you’re looking for advice, support, or want to explore a partnership, our team is ready to assist. Reach out to us and we’ll get back to you as soon as possible.
        </p>
      </div>

      {/* Main content */}
      <div className="flex flex-col md:flex-row w-full max-w-5xl gap-12">
        {/* Contact Form */}
        <motion.div
          className="bg-white shadow-md rounded-2xl p-8 flex-1"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              required
            />
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              required
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={6}
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="mt-4 bg-[#14B8A6] text-white font-semibold px-6 py-3 rounded-xl hover:bg-teal-800 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Contact Us"}
            </button>
          </form>
        </motion.div>

        {/* Contact Details */}
        <motion.div
          className="flex-1 flex flex-col justify-center gap-6 text-gray-700"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {contactDetails.map((detail, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className=" w-6 h-6 mt-1">{detail.icon}</div>
              <div>
                <h4 className="font-semibold">{detail.title}</h4>
                <p>{detail.info}</p>
              </div>
            </div>
          ))}

          {/* Social Media */}
          {/* <div className="flex items-center gap-4 mt-6">
            <FiFacebook className="w-6 h-6 cursor-pointer hover:text-[#2563EB]" />
            <FiTwitter className="w-6 h-6 cursor-pointer hover:text-[#2563EB]" />
            <FiLinkedin className="w-6 h-6 cursor-pointer hover:text-[#2563EB]" />
            <FiInstagram className="w-6 h-6 cursor-pointer hover:text-[#2563EB]" />
          </div> */}
        </motion.div>
      </div>
    </section>
  );
}
