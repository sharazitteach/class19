import React from 'react'

const page = () => {
  return (
    <div>
      <div className="bg-teal-100 min-h-screen">
      {/* Navbar */}
      <div className="bg-teal-600 text-white p-3 flex justify-between">
        <h1>FitLife</h1>
        <div>
          <a href="#" className="mr-2">Home</a>
          <a href="#">Programs</a>
        </div>
      </div>

      {/* Container 1 */}
      <div className="flex flex-col md:flex-row items-center p-6">
        <div className="flex-1 p-4">
          <h2 className="text-xl mb-2">Workout Plans</h2>
          <p>Get customized fitness routines.</p>
        </div>
        <div className="flex-1 p-4">
          <img src="/shari.jpg" alt="Gym" />
        </div>
      </div>

      {/* Container 2 */}
      <div className="flex flex-col md:flex-row items-center p-6 bg-white">
        <div className="flex-1 p-4">
          <img src="/shari.jpg" alt="Healthy Food" />
        </div>
        <div className="flex-1 p-4">
          <h2 className="text-xl mb-2">Healthy Diet</h2>
          <p>Balance workouts with good nutrition.</p>
        </div>
      </div>

      {/* Container 3 */}
      <div className="flex flex-col md:flex-row items-center p-6">
        <div className="flex-1 p-4">
          <h2 className="text-xl mb-2">Stay Motivated</h2>
          <p>Track your goals and keep pushing forward.</p>
        </div>
        <div className="flex-1 p-4">
          <img src="/shari.jpg" alt="Running" />
        </div>
      </div>
    </div>
    </div>
  )
}

export default page
