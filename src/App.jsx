export default function App() {
  const projects = [
    { name: "Todo App", desc: "React + Tailwind Todo App" },
    { name: "Weather App", desc: "React + Tailwind Weather App" },
    { name: "Calculator", desc: "React Calculator App" },
  ];

  const skills = ["React", "JavaScript", "Tailwind", "CSS", "HTML"];

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 text-gray-800">

      {/* Header */}
      <header className="w-full bg-blue-600 py-16 flex justify-center">
        <div className="max-w-4xl text-center px-4">
          <h1 className="text-5xl font-bold mb-2 text-white">Reyhane Raji</h1>
          <p className="text-xl text-white">Front-end Developer</p>
        </div>
      </header>

      {/* About */}
      <section className="w-full flex justify-center py-10">
        <div className="max-w-4xl text-center px-4">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p>
            I'm a front-end developer with experience in React, Tailwind,
            and building interactive web applications.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="w-full flex justify-center py-10">
        <div className="max-w-5xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center">
            {projects.map((p) => (
              <div key={p.name} className="bg-white p-6 rounded shadow text-center hover:scale-105 transition">
                <h3 className="font-bold text-2xl mb-2">{p.name}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="w-full flex justify-center py-10">
        <div className="max-w-4xl text-center px-4">
          <h2 className="text-3xl font-bold mb-6">Skills</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((s) => (
              <span key={s} className="bg-blue-200 text-blue-800 px-4 py-2 rounded-full">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="w-full flex justify-center py-10">
        <div className="max-w-4xl text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Contact</h2>
          <p>Email: reyhane@example.com</p>
          <p>Phone: +123 456 7890</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gray-800 py-4 text-center text-white">
        &copy; 2025 Reyhane Raji
      </footer>
    </div>
  );
}
