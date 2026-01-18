import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_knzknjs",
        "template_2hz13y1",
        formRef.current,
        "TwMq-QHtbt4E4EQvH"
      )
      .then(
        () => {
          alert("Message sent successfully ✅");
          e.target.reset();
        },
        () => {
          alert("Something went wrong ❌");
        }
      );
  };

  return (
    <section className="flex items-center justify-center bg-black px-5">

      {/* Card */}
      <div
        className="w-full max-w-md bg-[#0b1220] border border-[#9685fe] rounded-2xl p-8
                   shadow-[0_0_30px_rgba(150,133,254,0.15)]
                   transform transition-all duration-500
                   hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(150,133,254,0.3)]"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Contact Me
        </h2>

        <form ref={formRef} onSubmit={sendEmail} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm text-gray-400 mb-3">
              Your Name
            </label>
            <input
              type="text"
              name="from_name"
              required
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-xl bg-black text-white
                         border border-[#9685fe]
                         transition-all duration-300
                         focus:outline-none focus:border-[#9685fe]
                         focus:shadow-[0_0_15px_rgba(150,133,254,0.5)]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-400 mb-3">
              Your Email
            </label>
            <input
              type="email"
              name="reply_to"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl bg-black text-white
                         border border-[#9685fe]
                         transition-all duration-300
                         focus:outline-none focus:border-[#9685fe]
                         focus:shadow-[0_0_15px_rgba(150,133,254,0.5)]"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm text-gray-400 mb-3">
              Message
            </label>
            <textarea
              name="message"
              rows="4"
              required
              placeholder="Write your message..."
              className="w-full px-4 py-3 rounded-xl bg-black text-white resize-none
                         border border-[#9685fe]
                         transition-all duration-300
                         focus:outline-none focus:border-[#9685fe]
                         focus:shadow-[0_0_15px_rgba(150,133,254,0.5)]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-black
                       bg-[#9685fe]
                       transition-all duration-300
                       hover:bg-[#a395ff]
                       hover:shadow-[0_0_25px_rgba(150,133,254,0.7)]
                       active:scale-95"
          >
            Send Message 🚀
          </button>
        </form>
      </div>
      
    </section>
  );
};

export default Contact;
