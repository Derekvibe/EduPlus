import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import heroImage from "@/assets/hero-man.png";
import groupImage  from "@/assets/gtoups.png";


const HeroSection = () => {
  return (
    <section className=" section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold leading-tight text-foreground">
              Your Path to{" "}
              <span className="text-edu-purple">Academic</span> Success
              Begins Here
            </h1>
            
            <p className="text-foreground text-lg leading-relaxed max-w-lg">
              Study smarter with structured courses, clear explanations
              and reliable learning materials.
            </p>

            <motion.div 
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button 
                size="lg" 
                className="bg-edu-purple hover:bg-edu-purple-dark text-primary-foreground rounded-full px-8"
              >
                Enroll
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full px-8 border-foreground text-foreground hover:bg-background"
              >
                Learn More
              </Button>
            </motion.div>

            {/* Student avatars */}
            <motion.div 
              className="flex flex-col gap-4 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <img
                src={groupImage}
                alt="Online tutor with headset"
                className="rounded-2xl shadow-image w-min max-w-md lg:max-w-lg object-cover"
              />
              {/* <div className="flex -space-x-3">
                <Avatar className="w-10 h-10 border-2 border-background">
                  <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" alt="Student" />
                  <AvatarFallback>S1</AvatarFallback>
                </Avatar>
                <Avatar className="w-10 h-10 border-2 border-background">
                  <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" alt="Student" />
                  <AvatarFallback>S2</AvatarFallback>
                </Avatar>
                <Avatar className="w-10 h-10 border-2 border-background">
                  <AvatarImage src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100" alt="Student" />
                  <AvatarFallback>S3</AvatarFallback>
                </Avatar>
              </div> */}
              <p className="text-sm text-foreground">
                Over 300+ students learn with us.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              <img
                src={heroImage}
                alt="Online tutor with headset"
                className="rounded-2xl shadow-image w-full max-w-md lg:max-w-lg object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
