import { Outlet } from "react-router"
import Hero from "~/components/Hero"
import Timer from "~/components/not-required/Timer"

const HomeLayout = () => {
  const futureDate = 'July 22, 2025, 08:20:00'
  return (
    <>
      <Hero name='Deepak'/>
      <Timer futureDate= {futureDate} />
      <section className='max-w-6xl mx-auto px-6 my-8'>
        <Outlet />
      </section>
    </>
  )
}

export default HomeLayout
