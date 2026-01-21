const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Git",
  "GitHub",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <h2 className="text-3xl font-bold mb-10">
        Skills
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-3xl">
        {skills.map((skill) => (
          <div
            key={skill}
            className="
              group rounded-xl px-4 py-3
              bg-gray-100 dark:bg-gray-900
              border border-gray-200 dark:border-gray-800
              text-gray-800 dark:text-gray-100
              text-sm font-medium
              flex items-center justify-center
              transition
              hover:-translate-y-1
              hover:shadow-md
            "
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
