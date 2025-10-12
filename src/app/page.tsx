"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Project } from "@/types";
import ProfileCard from "@/components/ProfileCard";
import TechStackCard from "@/components/TechStackCard";
import ProjectCard from "@/components/ProjectCard";
import WorkCard from "@/components/WorkCard";
import ContactCard from "@/components/ContactCard";
import CertificationsCard from "@/components/CertificationsCard";
import { Toaster } from "react-hot-toast";

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "projects"));
        const projectsData: Project[] = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Project[];
        setProjects(projectsData);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="max-w-[80%] mx-auto py-10 px-4 md:px-40">
      {/* Global Toaster */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "rgba(16, 46, 55, 0.9)", // frosted dark background
            backdropFilter: "blur(8px)",
            color: "#00FFC6", // teal text
            border: "1px solid rgba(0,255,198,0.3)",
            fontWeight: "500",
          },
          success: {
            iconTheme: {
              primary: "#00FFC6",
              secondary: "#1E2A32",
            },
          },
          error: {
            iconTheme: {
              primary: "#FF6B6B",
              secondary: "#1E2A32",
            },
          },
        }}
      />

      {/* Profile */}
      <section id="profile" className="mb-16">
        <ProfileCard />
      </section>

      {/* Tech Stack */}
      <section id="techStack" className="mb-16">
        <TechStackCard />
      </section>

      {/* Projects */}
      <section id="projects" className="mb-16">
        <h2 className="text-2xl font-bold mb-4">Projects</h2>
        {loading ? (
          <p>Loading...</p>
        ) : projects.length > 0 ? (
          <div className="flex flex-col gap-4">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p>No projects available.</p>
        )}
      </section>

      {/* Certifications */}
      <section id="certifications" className="mb-16">
        <CertificationsCard />
      </section>

      {/* Education / Work */}
      <section id="work" className="mb-16">
        <WorkCard />
      </section>

      {/* Contact */}
      <section id="contact">
        <ContactCard />
      </section>
    </div>
  );
}
