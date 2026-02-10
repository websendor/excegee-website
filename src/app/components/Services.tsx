import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  Ruler,
  Home,
  HardHat,
  Wrench,
  FileCheck,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Commercial Construction",
    description:
      "High-quality commercial buildings designed for success and functionality.",
  },
  {
    icon: Home,
    title: "Residential Development",
    description:
      "Beautiful homes and communities that enhance quality of life.",
  },
  {
    icon: Ruler,
    title: "Architecture & Design",
    description: "Innovative architectural solutions tailored to your vision.",
  },
  {
    icon: HardHat,
    title: "General Contracting",
    description: "Complete project management from start to finish.",
  },
  {
    icon: Wrench,
    title: "Renovation & Remodeling",
    description:
      "Transform existing spaces into modern, functional environments.",
  },
  {
    icon: FileCheck,
    title: "Project Consultation",
    description: "Expert guidance to ensure your project's success.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive construction and real estate solutions tailored to
            your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              className="hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
