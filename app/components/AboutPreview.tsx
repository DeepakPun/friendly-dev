const AboutPreview = () => {
  return (
    <section className="mt-12 p-10 flex flex-col items-center gap-8 bg-gray-900 md:flex-row">
       <img
          src='/images/profile.jpg'
          alt='profile'
          className='w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md'
        />
        <div>
        <h1 className='text-3xl font-bold text-white mb-2'>👋 About Me</h1>
         <h2 className='text-2xl font-bold text-white mb-2'>
            Hello, I'm Deepak(Theepuk) 👋
          </h2>
          <p className='text-gray-300 text-lg'>
           I am a web development, programming and sports enthusiast.
          </p>
          </div>
    </section>
  )
}

export default AboutPreview
