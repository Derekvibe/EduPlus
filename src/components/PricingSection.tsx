import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";

const pricingPlans = [
  {
    name: "Basic",
    description:
      "A great starting point for students exploring new subjects and building learning confidence.",
    price: "$0",
    period: "Monthly",
    gradientClass: "pricing-gradient-basic",
    features: [
      "Access to selected lessons",
      "Basic academic resources",
      "Limited tech & life skills content",
      "Community learning access",
    ],
  },
  {
    name: "Premium",
    description:
      "Perfect for students who want full access, exam prep, and faster academic progress.",
    price: "$15",
    period: "Monthly",
    gradientClass: "pricing-gradient-premium",
    features: [
      "Full access to academic courses",
      "Tech & life skills content",
      "Practice quizzes & assignments",
      "Progress tracking",
    ],
  },
  {
    name: "Pro",
    description:
      "Built for top-performing students aiming for excellence and career-ready skills.",
    price: "$35",
    period: "Monthly",
    gradientClass: "pricing-gradient-pro",
    features: [
      "Access to selected lessons",
      "Basic academic resources",
      "Limited tech & life skills content",
      "Community learning access",
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: i * 0.12,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

const PricingSection = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-custom">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pricing
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Choose a plan that fits your learning goals and budget. Upgrade or downgrade anytime.
          </p>
        </ScrollReveal>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-card rounded-2xl overflow-hidden card-shadow-lg flex flex-col"
            >
              {/* Gradient header */}
              <div className={`${plan.gradientClass} p-6 pb-8 shadow-2xl rounded-b-lg`}>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {plan.description}
                </p>
                <div className="flex flex-col items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground ml-1 text-sm">
                    {plan.period}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="p-6 flex-grow">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-edu-purple" />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <div className="p-6 pt-0">
                <Button className="w-full bg-edu-navy-dark hover:bg-edu-navy text-primary-foreground rounded-lg">
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
