import { CheckCircle2 } from 'lucide-react';

const features = [
  'Expert team of developers and designers',
  'Agile development methodology',
  '24/7 customer support',
  'On-time project delivery',
  'Scalable and maintainable code',
  'Industry best practices',
];

export function About() {
  return (
    <section id="about" className="pb-18 md:py-24 bg-[#f3f3f373] overflow-hidden">
      <div className="container mx-auto px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-[#222222] mb-6 font-bold text-3xl md:text-4xl">
              Why Choose UnityAlgo?
            </h2>
            <p className="text-[#2E2E2E] mb-8 text-md md:text-2xl ">
              We are a team of passionate developers and designers committed to delivering
              cutting-edge web and enterprise solutions. Our mission is to empower businesses
              with technology that drives growth and innovation.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#7B0F0F] shrink-0 mt-1" />
                  <span className="text-[#222222] text-sm md:text-base">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Element */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-4/3 bg-linear-to-br from-[#7B0F0F] to-[#2E2E2E] flex items-center justify-center">
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 400 300" className="w-full h-full">
                    {[...Array(6)].map((_, i) => (
                      <g key={i}>
                        <circle
                          cx={50 + (i % 3) * 150}
                          cy={75 + Math.floor(i / 3) * 150}
                          r="40"
                          fill="none"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <circle
                          cx={50 + (i % 3) * 150}
                          cy={75 + Math.floor(i / 3) * 150}
                          r="20"
                          fill="white"
                        />
                      </g>
                    ))}
                    <line x1="90" y1="75" x2="160" y2="75" stroke="white" strokeWidth="2" />
                    <line x1="240" y1="75" x2="310" y2="75" stroke="white" strokeWidth="2" />
                    <line x1="90" y1="225" x2="160" y2="225" stroke="white" strokeWidth="2" />
                    <line x1="240" y1="225" x2="310" y2="225" stroke="white" strokeWidth="2" />
                    <line x1="50" y1="115" x2="50" y2="185" stroke="white" strokeWidth="2" />
                    <line x1="200" y1="115" x2="200" y2="185" stroke="white" strokeWidth="2" />
                    <line x1="350" y1="115" x2="350" y2="185" stroke="white" strokeWidth="2" />
                  </svg>
                </div>
                <div className="relative z-10 text-center text-white p-8">
                  <div className="text-6xl font-bold mb-4">100+</div>
                  <div className="text-2xl">Projects Delivered</div>
                </div>
              </div>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#7B0F0F] opacity-20 blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-[#2E2E2E] opacity-20 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
