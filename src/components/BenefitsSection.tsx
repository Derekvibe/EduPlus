import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const benefits = [
  {
    title: "Student-Friendly Learning",
    description:
      "Lessons are simple, well-structured, and easy to understand—no unnecessary confusion.",
  },
  {
    title: "Multiple Areas of Focus",
    description:
      "Learn academics, tech skills, and life skills all in one platform.",
  },
  {
    title: "Learn At Your Own Pace",
    description:
      "Study anytime, anywhere, and revisit lessons whenever you need.",
  },
  {
    title: "Supportive Learning Environment",
    description:
      "Designed to motivate, guide, and help students stay consistent and confident.",
  },
  {
    title: "Practical And Relevant Contents",
    description:
      "Courses focus on real-world knowledge that helps in exams and future careers.",
  },
  {
    title: "Improved Productivity",
    description:
      "Built-in tools and guidance help you manage your time and study more effectively.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: i * 0.1,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

const BenefitsSection = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-custom">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Benefits Of <span className="text-edu-purple">EduPlus</span>
          </h2>
        </ScrollReveal>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={benefit.title} 
              className="flex gap-4"
              custom={index}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
            >
              {/* Purple dot */}
              <div className="flex-shrink-0 mt-1">
                <div className="w-3 h-3 rounded-full bg-edu-purple" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-edu-purple mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
