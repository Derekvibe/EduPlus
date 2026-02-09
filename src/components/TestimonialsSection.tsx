import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ScrollReveal from "@/components/ScrollReveal";
import avatarJoshua from "@/assets/avatar-joshua.jpg";

const testimonials = [
  {
    name: "Joshua Uche",
    date: "12/12/2000",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    avatar: avatarJoshua,
  },
  {
    name: "Emmanualla Okafor",
    date: "05/03/2001",
    content:
      "EduPlus transformed the way I study. The structured courses and practical resources helped me improve my grades significantly. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
  },
  {
    name: "Michael Victor",
    date: "18/07/2002",
    content:
      "As a working student, the flexibility to learn at my own pace has been invaluable. The tech skills I gained here helped me land my first internship!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section className="bg-background section-padding">
      <div className="container-custom">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Testimonials
          </h2>
          <p className="text-foreground max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua.
          </p>
        </ScrollReveal>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Description */}
          <ScrollReveal direction="left" className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
              Don't Listen To Us, Listen To Them Our Users
            </h3>
            <p className="text-foreground leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing
              elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>
            <p className="text-foreground">
              Lorem ipsum dolor sit amet, consectetur
              adipiscing elit, sed
            </p>
          </ScrollReveal>

          {/* Right Column - Testimonial Card */}
          <ScrollReveal direction="right">
            <div className="bg-edu-blue-gray rounded-2xl p-6 md:p-8 overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={currentTestimonial.avatar} alt={currentTestimonial.name} />
                      <AvatarFallback>{currentTestimonial.name[0]}</AvatarFallback>
                    </Avatar>
                    <h4 className="text-lg font-semibold text-foreground">
                      {currentTestimonial.name}
                    </h4>
                  </div>

                  <p className="text-foreground leading-relaxed mb-6">
                    {currentTestimonial.content}
                  </p>

                  <span className="text-sm text-foreground">
                    {currentTestimonial.date}
                  </span>
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5 text-foreground" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-edu-navy-dark flex items-center justify-center hover:bg-edu-navy transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5 text-primary-foreground" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
