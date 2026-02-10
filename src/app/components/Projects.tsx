import { Card, CardContent } from "@/components/ui/card";
import { ImageWithFallback } from "./ImageWithFallback";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "Skyline Luxury Residences",
    category: "Residential",
    location: "Accra",
    image:
      "https://images.unsplash.com/photo-1638369022547-1c763b1b9b3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwaG91c2V8ZW58MXx8fHwxNzcwNjg5NTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Modern luxury apartments with premium amenities",
  },
  {
    id: 2,
    title: "TechHub Office Complex",
    category: "Commercial",
    location: "Ho",
    image:
      "https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MDY0MTI5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "State-of-the-art office space for modern businesses",
  },
  {
    id: 3,
    title: "Riverside Community",
    category: "Residential",
    location: "Kumasi",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzcwNjUxMzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Family-friendly homes with scenic views",
  },
  {
    id: 4,
    title: "Metro Plaza Development",
    category: "Commercial",
    location: "Accra",
    image:
      "https://images.unsplash.com/photo-1637044875244-6a002ad32799?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwY3JhbmV8ZW58MXx8fHwxNzcwNjgyNDc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Mixed-use development in prime location",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of successful developments and constructions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow"
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-blue-600">
                  {project.category}
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-3">{project.description}</p>
                <p className="text-sm text-gray-500">📍 {project.location}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
