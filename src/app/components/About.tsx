import { CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

const stats = [
  { label: "Years of Experience", value: "25+" },
  { label: "Projects Completed", value: "500+" },
  { label: "Happy Clients", value: "300+" },
  { label: "Team Members", value: "150+" },
];

const values = [
  "Quality craftsmanship in every project",
  "On-time delivery and budget adherence",
  "Sustainable and eco-friendly practices",
  "Client satisfaction is our priority",
];

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-[500px] rounded-2xl overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758798349125-5c297b18b8b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB0ZWFtJTIwd29ya2Vyc3xlbnwxfHx8fDE3NzA2MzYyNjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Construction team"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl text-gray-900 mb-6">
              Building Excellence Since 1999
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              BuildCraft is a leading real estate and construction company
              dedicated to delivering exceptional projects. With decades of
              experience, we've established ourselves as a trusted partner for
              residential, commercial, and industrial developments.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Our team of skilled professionals combines innovative design,
              quality craftsmanship, and sustainable practices to create spaces
              that exceed expectations.
            </p>

            {/* Values */}
            <div className="space-y-3 mb-8">
              {values.map((value) => (
                <div key={value} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{value}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl text-blue-600 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
