import { N8nExperience } from "@/components/n8n-experience";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { subjectThemes, type SubjectCategory } from "@shared/schema";

export default function Home() {
  const [location] = useLocation();
  const [selectedSubject, setSelectedSubject] = useState<SubjectCategory | null>(null);

  useEffect(() => {
    // Parse URL parameters to get selected subject
    const params = new URLSearchParams(window.location.search);
    const subject = params.get('subject') as SubjectCategory;
    
    if (subject && subject in subjectThemes) {
      setSelectedSubject(subject);
    } else {
      setSelectedSubject(null);
    }
  }, [location]);

  return (
    <div className="h-screen overflow-hidden">
      <N8nExperience selectedSubject={selectedSubject} />
    </div>
  );
}