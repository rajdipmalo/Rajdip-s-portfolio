"use client";

import { useForm } from "react-hook-form";
import { ContactSubmission } from "@/types";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { motion } from "framer-motion";
import toast, { Toaster, ToastPosition } from "react-hot-toast";

export default function ContactCard() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactSubmission>();

  // Detect system dark mode dynamically
  const isSystemDarkMode = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;

  const toastOptions = (type: "success" | "error") => {
    const darkMode = isSystemDarkMode();
    return {
      position: "top-center" as ToastPosition,
      style: {
        background: darkMode ? "rgba(30,42,50,0.85)" : "rgba(255,255,255,0.85)",
        color: darkMode ? "#FFFFFF" : "#111827",
        border: `1px solid ${type === "success" ? "#5EEAD4" : "#F87171"}`,
        backdropFilter: "blur(8px)",
        boxShadow: darkMode
          ? `0 0 15px ${type === "success" ? "rgba(94,234,212,0.5)" : "rgba(248,113,113,0.5)"}`
          : "0 2px 8px rgba(0,0,0,0.2)",
        padding: "12px 20px",
        borderRadius: "12px",
        fontWeight: 500,
      },
    };
  };

  const onSubmit = async (data: ContactSubmission) => {
    try {
      await addDoc(collection(db, "contacts"), data);
      toast.success("Message sent successfully!", toastOptions("success"));
      reset();
    } catch (error) {
      console.error(error);
      toast.error("Error sending message. Please try again.", toastOptions("error"));
    }
  };

  return (
    <section
      id="contact"
      className="w-full pt-12 pb-24 px-6 sm:px-12 text-gray-900 dark:text-white"
    >
      {/* Toaster for global toasts */}
      <Toaster />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold mb-12 text-center"
      >
        Contact Me
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="
          max-w-xl mx-auto
          bg-white/70 dark:bg-[#1E2A32]/80 backdrop-blur-sm
          border border-gray-200 dark:border-gray-700
          rounded-2xl shadow-md dark:shadow-[0_0_15px_rgba(94,234,212,0.3)]
          transition-all duration-300
          p-8
        "
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <input
            {...register("name", { required: "Name is required" })}
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg bg-white/70 dark:bg-[#1E2A32]/60 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white backdrop-blur-sm"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

          <input
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, message: "Invalid email" },
            })}
            placeholder="Your Email"
            className="w-full p-3 border rounded-lg bg-white/70 dark:bg-[#1E2A32]/60 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white backdrop-blur-sm"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

          <textarea
            {...register("message", { required: "Message is required" })}
            placeholder="Your Message"
            rows={5}
            className="w-full p-3 border rounded-lg bg-white/70 dark:bg-[#1E2A32]/60 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white backdrop-blur-sm"
          />
          {errors.message && <p className="text-red-500 text-sm">{errors.message.message}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-teal-500 text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition shadow-md dark:shadow-[0_0_10px_rgba(94,234,212,0.4)] ${isSubmitting ? "opacity-60 cursor-not-allowed" : ""}`}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </motion.div>
    </section>
  );
}
