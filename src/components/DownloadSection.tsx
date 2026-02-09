import { motion } from "framer-motion";
import { Apple, Play } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import QRImage  from "@/assets/QR-Code.png";

const DownloadSection = () => {
  return (
    <section className="bg-edu-blue-gray section-padding">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left - App info */}
          <ScrollReveal direction="left" className="flex flex-col">

            <h3 className="text-3xl font-bold text-foreground mb-2">
                Download Our App
              </h3>

            <div className="flex gap-4">
              <div className="w-24 h-24 bg-edu-purple-dark rounded-xl flex items-center justify-center">
              {/* <div className="w-12 h-12  rounded-lg" /> */}
            </div>
            <div>
              <div className="flex items-center gap-4">
                {/* <div className="w-16 h-16 bg-edu-purple-light rounded-xl flex items-center justify-center">
                  <div className="text-edu-purple text-sm font-bold">App</div>
                </div> */}
                <div>
                  <h4 className="font-bold text-3xl text-foreground">
                    Edu<span className="text-edu-purple">Plus</span>
                  </h4>
                  <p className="text-lg text-foreground">
                    Over 10K+ downloads
                  </p>
                  <p className="text-lg text-foreground">
                    Made for students all over the world
                  </p>
                </div>
              </div>
            </div>

            </div>
            
          </ScrollReveal>

          {/* Right - QR & Download buttons */}
          <ScrollReveal direction="right" className="flex items-center gap-6">
            {/* QR Code placeholder */}
            <div className="w-24 h-24 bg-background rounded-xl flex items-center justify-center border border-border">
              <img src={QRImage} alt="QR Code" />
              {/* <div className="grid grid-cols-5 gap-0.5">
                {[...Array(25)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 ${
                      Math.random() > 0.5 ? "bg-foreground" : "bg-background"
                    }`}
                  />
                ))}
              </div> */}
            </div>

            {/* Download buttons */}
            <div className="flex flex-col gap-3">
              <motion.a
                href="#"
                className="flex items-center gap-3 bg-edu-navy-dark hover:bg-edu-navy text-primary-foreground px-5 py-3 rounded-lg transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-5 h-5" />
                <div>
                  <p className="text-xs">Download For Android</p>
                  <p className="text-sm font-semibold">Google Play Store</p>
                </div>
              </motion.a>
              <motion.a
                href="#"
                className="flex items-center gap-3 bg-edu-navy-dark hover:bg-edu-navy text-primary-foreground px-5 py-3 rounded-lg transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Apple className="w-5 h-5" />
                <div>
                  <p className="text-xs">Download For iOS</p>
                  <p className="text-sm font-semibold">iOS App Store</p>
                </div>
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default DownloadSection;
