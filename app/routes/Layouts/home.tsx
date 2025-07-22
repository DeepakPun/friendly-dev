import { Outlet } from "react-router"
import Hero from "~/components/Hero"
import Timer from "~/components/not-required/Timer"

const HomeLayout = () => {
  // const currentTime = new Date().getTime()
  const futureDate = 'July 22, 2025, 08:05:00'
  // const futureTime = new Date(futureDate).getTime()
  return (
    <>
      <Hero name='Stark'/>
      <Timer futureDate= {futureDate} />
      {/* {futureTime > currentTime && <Timer futureDate= {futureDate} />} */}
      <section className='max-w-6xl mx-auto px-6 my-8'>
        <Outlet />
      </section>
    </>
  )
}

export default HomeLayout
