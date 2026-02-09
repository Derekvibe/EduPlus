import { motion } from "framer-motion";
import { Monitor, FlaskConical, Users } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const focusAreas = [
  {
    title: "Tech",
    description:
      "Build practical tech skills through beginner-friendly lessons designed to prepare you for today's digital world.",
    icon: Monitor,
    iconBg: "bg-edu-purple",
    borderColor: "border-edu-purple",
  },
  {
    title: "Academics",
    description:
      "Understand your subjects better with clear explanations, guided practice, and exam-focused learning support.",
    icon: FlaskConical,
    iconBg: "bg-edu-orange",
    borderColor: "border-edu-orange",
  },
  {
    title: "Life and Career Skills",
    description:
      "Develop essential skills like communication, productivity, and career readiness to succeed beyond the classroom.",
    icon: Users,
    iconBg: "bg-edu-teal",
    borderColor: "border-edu-teal",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.15,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

const AreaOfFocusSection = () => {
  return (
    <section className=" section-padding">
      <div className="container-custom">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-block border-t-2 border-l-2 border-r-2 border-edu-purple rounded-t-xl px-8 pt-4 pb-2">
            <h2 className="text-3xl md:text-4xl font-bold text-edu-purple">
              Area Of Focus
            </h2>
          </div>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </ScrollReveal>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {focusAreas.map((area, index) => (
            <motion.div
              key={area.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className={`relative bg-edu-gray-card rounded-2xl p-8 pt-16 border-t-4 ${area.borderColor} card-shadow bg-edu-gray-card shadow-2xl`}
            >
              {/* Icon bubble */}
              <div
                className={`absolute -top-6 left-6 w-14 h-14 ${area.iconBg} rounded-full flex items-center justify-center shadow-lg`}
              >
                <area.icon className="w-6 h-6 text-primary-foreground" />
              </div>

              <h3 className="text-xl font-bold text-foreground mb-4">
                {area.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreaOfFocusSection;
