import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-red-800 text-white pt-24">
      {/* Hero Section */}
      <section className="text-center px-6 py-20">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-4 tracking-wide"
        >
          Train. Improve. <span className="text-red-500">Succeed.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-300 max-w-2xl mx-auto mb-8"
        >
          Welcome to DoBu Martial Arts where strength, discipline, and
          self-confidence come together. Join us to explore our wide range of
          martial arts classes, fitness programs, and world-class facilities.
        </motion.p>

        <div className="flex justify-center gap-6">
          <Link
            to="/generalinfo"
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition"
          >
            View Info
          </Link>
          <Link
            to="/register"
            className="border border-red-500 text-red-400 hover:bg-red-600 hover:text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Join Now
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="px-10 py-16 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-red-500 mb-6">
          About DoBu Martial Arts
        </h2>
        <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
          DoBu Martial Arts is a state-of-the-art martial arts gym offering a
          variety of disciplines including Karate, Judo, Taekwondo, and
          Brazilian Jiu-Jitsu. Our facilities include a large matted training
          area, a fully-equipped gym, a sauna, steam room, and spacious changing
          facilities.
        </p>
      </section>

      {/* Facilities Section */}
      <section className="bg-white/10 py-16 text-center">
        <h2 className="text-3xl font-semibold text-red-500 mb-8">
          Our Facilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10 max-w-6xl mx-auto">
          {[
            { title: "Matted Martial Arts Area", desc: "Spacious and safe for all skill levels." },
            { title: "Fully Equipped Gym", desc: "Top-notch fitness and strength training equipment." },
            { title: "Sauna & Steam Room", desc: "Relax and recover after your sessions." },
          ].map((facility, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-black/30 p-6 rounded-xl border border-red-500/30"
            >
              <h3 className="text-xl font-semibold text-red-400 mb-2">
                {facility.title}
              </h3>
              <p className="text-gray-300 text-sm">{facility.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
