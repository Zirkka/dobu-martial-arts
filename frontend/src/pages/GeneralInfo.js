import React from "react";

export default function GeneralInfo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-red-900 text-white px-6 py-12">
      {/* Page Header */}
      <h1 className="text-4xl font-bold text-center text-red-500 mb-10">
        DoBu Martial Arts - General Information
      </h1>

      {/* About Section */}
      <section className="max-w-4xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold text-red-400 mb-4">
          DoBu Martial Arts
        </h2>
        <p className="text-gray-300 leading-relaxed">
          DoBu Martial Arts is a professional martial arts academy dedicated to
          helping students achieve their personal goals in fitness, discipline,
          and self-defense. Our highly qualified instructors teach a range of
          martial arts in a safe, structured, and motivating environment.
        </p>
      </section>

      {/* Martial Arts Offered */}
      <section className="max-w-4xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold text-red-400 mb-4">
          Martial Arts Offered
        </h2>
        <ul className="grid md:grid-cols-2 gap-4 text-gray-300">
          <li className="bg-white/10 p-4 rounded-lg border border-red-500/30">
            🥋 <span className="font-semibold text-white">Judo:</span> Focuses on throws,
            grappling, and control techniques.
          </li>
          <li className="bg-white/10 p-4 rounded-lg border border-red-500/30">
            🥊 <span className="font-semibold text-white">Kickboxing:</span> Combines
            boxing punches with powerful kicks for cardio and self-defense.
          </li>
          <li className="bg-white/10 p-4 rounded-lg border border-red-500/30">
            🐉 <span className="font-semibold text-white">Karate:</span> Develops speed,
            power, and discipline through striking techniques.
          </li>
          <li className="bg-white/10 p-4 rounded-lg border border-red-500/30">
            🦅 <span className="font-semibold text-white">Taekwondo:</span> Known for
            high kicks, agility, and precision.
          </li>
          <li className="bg-white/10 p-4 rounded-lg border border-red-500/30">
            🧘 <span className="font-semibold text-white">Jiu-Jitsu:</span> Ground-based
            self-defense emphasizing locks and submissions.
          </li>
        </ul>
      </section>

      {/* Membership Plans */}
      <section className="max-w-4xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold text-red-400 mb-4">
          Membership Plans
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white/10 border border-red-500/30 rounded-lg text-gray-200">
            <thead>
              <tr className="bg-red-700/40 text-white">
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Price</th>
                <th className="px-4 py-2 text-left">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Basic</td>
                <td className="px-4 py-2">£25/month</td>
                <td className="px-4 py-2">Access to all group classes.</td>
              </tr>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Intermediate</td>
                <td className="px-4 py-2">£35/month</td>
                <td className="px-4 py-2">Basic + weekend sparring sessions.</td>
              </tr>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Advanced</td>
                <td className="px-4 py-2">£45/month</td>
                <td className="px-4 py-2">All access + one private class/month.</td>
              </tr>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Elite</td>
                <td className="px-4 py-2">£60/month</td>
                <td className="px-4 py-2">Includes full benefits + gym access.</td>
              </tr>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Private Tuition</td>
                <td className="px-4 py-2">£15/hour</td>
                <td className="px-4 py-2">1-on-1 personalized training.</td>
              </tr>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Junior</td>
                <td className="px-4 py-2">£25/month</td>
                <td className="px-4 py-2">Special program for under-16 students.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Facilities */}
      <section className="max-w-4xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold text-red-400 mb-4">Facilities</h2>
        <ul className="grid md:grid-cols-2 gap-4 text-gray-300">
          <li className="bg-white/10 p-4 rounded-lg border border-red-500/30">
            🏋️ Modern training gym with professional mats
          </li>
          <li className="bg-white/10 p-4 rounded-lg border border-red-500/30">
            🚿 Clean changing rooms and showers
          </li>
          <li className="bg-white/10 p-4 rounded-lg border border-red-500/30">
            ☕ Members’ lounge and café area
          </li>
          <li className="bg-white/10 p-4 rounded-lg border border-red-500/30">
            🧘 Yoga and recovery area
          </li>
        </ul>
      </section>

      {/* Instructors */}
      <section className="max-w-4xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold text-red-400 mb-4">Our Instructors</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white/10 border border-red-500/30 rounded-lg text-gray-200">
            <thead>
              <tr className="bg-red-700/40 text-white">
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Specialization</th>
                <th className="px-4 py-2 text-left">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Sensei David</td>
                <td className="px-4 py-2">Judo</td>
                <td className="px-4 py-2">Head Instructor</td>
              </tr>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Master Lee</td>
                <td className="px-4 py-2">Taekwondo</td>
                <td className="px-4 py-2">Senior Coach</td>
              </tr>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Coach Sarah</td>
                <td className="px-4 py-2">Kickboxing</td>
                <td className="px-4 py-2">Fitness Instructor</td>
              </tr>
              <tr className="border-t border-gray-600">
                <td className="px-4 py-2">Instructor John</td>
                <td className="px-4 py-2">Karate</td>
                <td className="px-4 py-2">Junior Instructor</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
