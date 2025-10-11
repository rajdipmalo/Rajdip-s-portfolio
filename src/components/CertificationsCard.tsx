"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { motion } from "framer-motion";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  url?: string;
};

export default function CertificationsCard() {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCertifications = async () => {
      const querySnapshot = await getDocs(collection(db, "certifications"));
      const certsData: Certification[] = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Certification[];
      setCertifications(certsData);
      setLoading(false);
    };
    fetchCertifications();
  }, []);

  return (
    <section
      id="certifications"
      className="w-full pt-6 pb-12 px-6 sm:px-12 text-gray-900 dark:text-white"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold mb-12 text-center"
      >
        Certifications
      </motion.h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : certifications.length > 0 ? (
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="
                bg-white/70 dark:bg-[#1E2A32]/80 backdrop-blur-sm
                border border-gray-200 dark:border-gray-700
                p-6 rounded-xl
                shadow-md dark:shadow-[0_0_15px_rgba(94,234,212,0.3)]
                hover:shadow-lg hover:scale-[1.02]
                transition-all duration-300
              "
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {cert.title}
              </h3>
              <p className="text-teal-400 font-medium mb-1">{cert.issuer}</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">{cert.date}</p>

              {cert.description && (
                <p className="text-gray-700 dark:text-gray-300 mb-3 text-sm line-clamp-4">
                  {cert.description}
                </p>
              )}

              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-500 hover:underline text-sm"
                >
                  View Certificate
                </a>
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No certifications available.</p>
      )}
    </section>
  );
}
