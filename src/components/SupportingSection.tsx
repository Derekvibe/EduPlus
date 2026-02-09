import ScrollReveal from "@/components/ScrollReveal";
import studentsImage from "@/assets/students-studying.jpg";

const SupportingSection = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-custom space-y-24">
        {/* First row - Text blocks */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <ScrollReveal delay={0}>
            <p className="text-foreground leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              do eiusmod tempor incididuntdd hfhghhjsjp fjjgjghdj mshhf ut labore et dolore magna
              aliqua.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="text-foreground leading-relaxed text-right">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              do eiusmod tempor incididuntdd hfhghhjsjp fjjgjghdj mshhf ut labore et dolore magna
              aliqua.
            </p>
          </ScrollReveal>
        </div>

        {/* Second row - Image and text */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <ScrollReveal direction="left" className="space-y-6 order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight text-foreground">
              Boost Your{" "}
              <span className="text-edu-purple">Productivity</span> And{" "}
              <span className="text-edu-purple">Learning</span> Skills With{" "}
              <span className="text-edu-purple">EduPlus</span>
            </h2>
            
            <p className="text-muted-foreground leading-relaxed">
              Learn smarter with structured courses, practical
              tools, and resources designed to help you study
              efficiently and achieve more.
            </p>
          </ScrollReveal>

          {/* Right Column - Image */}
          <ScrollReveal direction="right" className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <img
              src={studentsImage}
              alt="Students studying together"
              className="rounded-2xl shadow-image w-full max-w-md lg:max-w-lg object-cover"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default SupportingSection;
