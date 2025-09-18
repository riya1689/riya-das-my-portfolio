const Achievement1 = () => (
    <section id="achievement" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-white mb-12">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PROJECTS.map(project => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>
        </div>
    </section>
);

const Achievement = () => {

  return (
    // Make sure the id here matches the nav link ("acheivement")
    <section id="achievement" className="py-20">
      <div className="container mx-auto px-6 flex flex-col">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          My Achievement
        </h2>

        {/* The interactive achievement card */}
        <div
          className="
            bg-[#0d1117] p-4 rounded-lg shadow-lg
            cursor-pointer select-none
            transition-all duration-300 ease-in-out
            transform 
            hover:scale-105 hover:-rotate-3 hover:shadow-2xl hover:shadow-sky-400/25
          "
        >
          <img
            src={achievementImage} className="h-[30%] w-[90%] items-center"
            alt="GitHub Contributions Chart"
            draggable="false"
          />
        </div>
        <p className="text-slate-400 mt-6 text-center">
        </p>
      </div>
    </section>
  );
};