const AboutPage = () => {
  return (
    <div className='max-w-5xl mx-auto px-6 py-16 bg-gray-900'>
      {/* Intro */}
      <div className='flex flex-col md:flex-row md:items-start items-center gap-10 mb-12'>
        <img
          src='/images/profile.jpg'
          alt='profile'
          className='w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md'
        />
        <div>
          <h1 className='text-3xl font-bold text-white mb-2'>
            Hello, I'm Deepak(Theepuk) 👋
          </h1>
          <p className='text-gray-300 text-lg'>
           I am a web development, programming and sports enthusiast.
          </p>
        </div>
      </div>

      {/* Bio Section */}
      <div className='mb-12'>
        <h2 className='text-2xl font-semibold text-white mb-4'>My Mission</h2>
        <p className='text-gray-300 leading-relaxed'>
          To become a full stack developer full time. Additional interests include DevSecOps, Cloud Computing, Cybersecurity, Football(soccer), Hiking, Movies(Avengers: Endgame, Lahure(Nepali Movie))
        </p>
      </div>

      {/* Tech Stack */}
      <h2 className='text-2xl font-semibold text-white mb-4'>🚀 Tech I Use</h2>
      <ul className='flex flex-wrap gap-4 text-sm text-gray-300'>
        {[
          'React',
          'Next.js',
          'Tailwind CSS',
          'Node.js',
          'MongoDB',
          'PostgreSQL',
          'AWS',
          'Express JS',
          'DevOps',
          'CI/CD',
          'Docker',
        ].map((tech) => (
          <li key={tech} className='bg-gray-700 px-3 py-1 rounded-md'>
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;