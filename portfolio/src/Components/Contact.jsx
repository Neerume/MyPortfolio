import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "neerakhatri03@gmail.com",
    link: "mailto:neerakhatri03@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "9849687127",
    link: "tel:9849687127",
  },
  {
    icon: FaGithub,
    title: "GitHub",
    value: "github.com/Neerume",
    link: "https://github.com/Neerume",
  },
  {
    icon: FaLinkedin,
    title: "LinkedIn",
    value: "Connect with me",
    link: "https://www.linkedin.com/",
  },
];

const Contact = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      id="contact"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center">
          Get In <span className="text-blue-500">Touch</span>
        </h2>

        <p className="text-gray-400 text-sm sm:text-base lg:text-lg text-center pt-3 mb-10 sm:mb-12 max-w-2xl mx-auto">
          Have a question, opportunity, or just want to connect? Feel free to
          reach out. I'd love to hear from you!
        </p>

        {/* Contact Cards */}
        <div className=" grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto">
          {contactDetails.map((contact, index) => (
            <motion.a
              key={index}
              href={contact.link}
              target={
                contact.title === "Email" || contact.title === "Phone"
                  ? undefined
                  : "_blank"
              }
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="
                flex
                items-center
                gap-4
                bg-gray-900
                border
                border-gray-700
                rounded-xl
                p-5
                sm:p-6
                hover:border-blue-500
                hover:-translate-y-2
                transition-all
                duration-300
                shadow-lg
              "
            >
              {/* Icon */}
              <div
                className="
                bg-gray-800
                p-3
                rounded-lg
                text-blue-400
              "
              >
                <contact.icon size={26} />
              </div>

              {/* Details */}
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {contact.title}
                </h3>

                <p className="text-gray-400 text-sm break-all">
                  {contact.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-5">
            I'm always open to learning, collaboration, and new opportunities.
          </p>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=neerakhatri03@gmail.com&su=Hello%20Neera"
            target="_blank"
            rel="noopener noreferrer"
            className="
    inline-flex
    items-center
    gap-2
    bg-blue-500
    hover:bg-blue-600
    text-white
    font-medium
    px-6
    py-3
    rounded-lg
    transition
    duration-300
  "
          >
            <Send size={18} />
            Say Hello
          </a>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
