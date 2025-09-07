import Image from 'next/image';
import AnimatedSection from '@/components/AnimatedSection';

export default function Home() {
  return (
    <div className="flex flex-col items-center px-6 space-y-32">
      {/* HERO */}
      <AnimatedSection>
        <section
          id="about"
          className="flex flex-col items-center text-center space-y-6"
        >
          <Image
            src="https://picsum.photos/300"
            alt="My photo"
            width={200}
            height={200}
            className="rounded-full shadow-xl border-4 border-white"
          />
          <h1 className="text-5xl font-extrabold">Hi 👋 I&apos;m Oleksandr</h1>
          <p className="max-w-xl text-lg text-gray-600">
            Fullstack Developer • I love creating modern websites with good UI/UX.
            ✨
          </p>
        </section>
      </AnimatedSection>

      {/* PROJECTS */}
      <AnimatedSection>
        <section id="projects" className="max-w-5xl w-full space-y-12">
          <h2 className="text-4xl font-bold text-center">My Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((id) => (
              <div
                key={id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition transform"
              >
                <Image
                  src={`https://picsum.photos/seed/${id}/600/400`}
                  alt={`Project ${id}`}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold">Project {id}</h3>
                  <p className="text-gray-600 mt-2">
                    Brief description of the project {id}. Technologies used: Next.js,
                    Tailwind, Framer Motion.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* CONTACT */}
      <AnimatedSection>
        <section id="contact" className="text-center space-y-6 mb-20">
          <h2 className="text-4xl font-bold">Contacts</h2>
          <p className="text-gray-600">
            Contact me in any convenient way:
          </p>
          <div className="flex justify-center space-x-6 text-lg font-medium">
            <a
              href="mailto:kov280396@gmail.com"
              className="text-blue-600 hover:underline"
            >
              Email
            </a>
            <a
              href="https://github.com/oleksandr-kovalchuk"
              target="_blank"
              className="hover:underline"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/oleksandr-kovalchuk-5ab0772b8"
              target="_blank"
              className="text-blue-700 hover:underline"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
