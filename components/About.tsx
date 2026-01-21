export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24">
      <div
        className="
          relative rounded-2xl
          bg-white dark:bg-gray-950
          border border-gray-200 dark:border-gray-800
          p-8 md:p-12
        "
      >
        {/* Accent bar */}
        <span className="absolute left-0 top-8 h-12 w-1 bg-gray-900 dark:bg-white rounded-r" />

        <h2 className="text-3xl font-bold mb-6">About Me</h2>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl text-lg">
          I’m <span className="font-semibold text-black dark:text-white">Chanuka Wimalasiri</span>, 
          a BSc (Hons) Information Technology undergraduate at SLIIT. I’m passionate about technology and 
          open to opportunities in <span className="font-semibold text-black dark:text-white">
          Software Development, QA, AI, DevOps,</span> and other IT fields. 
          <br /><br />
          I enjoy learning new technologies, solving problems, and growing professionally while contributing 
          meaningfully to any team or project I join.
        </p>
      </div>
    </section>
  );
}
