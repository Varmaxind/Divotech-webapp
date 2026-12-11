import { Helmet } from "react-helmet-async";
import { motion } from "motion/react";
import { Shield, Zap, Target, Factory, Users, Award } from "lucide-react";

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      <Helmet>
        <title>About Us | Divotech Technologies</title>
        <meta name="description" content="Divo Technologies (Divotech) manufactures precision regulated DC high voltage, pulsed DC, sinewave and high current power supplies and X-ray sources in Hyderabad, India. MSME and DPIIT-recognised startup, incorporated in 2015." />
      </Helmet>

      {/* Hero */}
      <section className="bg-slate-50 py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-700 font-bold text-[10px] uppercase tracking-widest block mb-4">The Divotech Story</span>
              <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-8 leading-tight italic">
                Engineering <span className="text-blue-700">Power</span> Integrity.
              </h1>
              <div className="space-y-5 text-slate-600 leading-relaxed mb-8">
                <p className="text-lg">
                  DIVO TECHNOLOGIES PRIVATE LIMITED, an MSE incorporated on 07-10-2015, is recognised as a startup by the Department for Promotion of Industry and Internal Trade (DPIIT).
                </p>
                <p>
                  Divotech is a manufacturer of precision regulated DC high voltage power supplies, Pulsed DC, sinewave and High Current DC power supplies, and X-Ray sources for industrial and scientific applications. We offer a wide range of advanced standard and customised products, and we specialise in partnering with OEMs to develop, produce and support the optimum solution for each system and market segment.
                </p>
                <p>
                  Our development and manufacturing facility is in Hyderabad, India.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <Shield className="h-5 w-5 text-blue-700 mb-2" />
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Status</div>
                  <div className="text-sm font-bold text-slate-900">MSME · DPIIT-Recognised Startup</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <Award className="h-5 w-5 text-blue-700 mb-2" />
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Quality</div>
                  <div className="text-sm font-bold text-slate-900">ISO 9001 Compliant</div>
                </div>
              </div>
            </div>
            <div className="aspect-video bg-slate-200 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200" 
                alt="Divotech Facility"
                className="w-full h-full object-cover grayscale brightness-110"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* High Voltage Expertise */}
      <section className="py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <span className="text-blue-700 font-bold text-[10px] uppercase tracking-widest block mb-4">What We Do</span>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">High Voltage Expertise</h2>
            </div>
            <div className="lg:col-span-2 space-y-5 text-slate-600 leading-relaxed">
              <p>
                Divotech's design team is dedicated to the development and production of advanced HV power conversion products, driven by customer requirements for precision power in a wide range of high-tech applications. Divotech provides a full range of high voltage regulated DC switching power supplies for industrial and scientific applications.
              </p>
              <p>
                Models range from <strong className="text-slate-900">0 to 130 kV DC</strong> and <strong className="text-slate-900">1 W to 50 kW or more</strong>, and are used across a broad range of industrial and research applications with leading OEMs, national laboratories and major universities.
              </p>
              <p>
                We believe in profitable, sustainable and enjoyable long-term relationships with employees, customers and suppliers. Divotech is committed to continuously advancing high voltage and high current technologies by introducing new products that offer superior performance in smaller packages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-slate-900 p-12 rounded-3xl text-white relative overflow-hidden">
               <Target className="h-12 w-12 text-blue-400 mb-8" />
               <h3 className="text-2xl font-bold mb-6 italic tracking-tight">Our Vision</h3>
               <p className="text-slate-400 text-lg leading-relaxed">To become the global benchmark for Indian-made high voltage and high current power conversion systems through consistent innovation and engineering excellence.</p>
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            </div>
            <div className="bg-blue-700 p-12 rounded-3xl text-white relative overflow-hidden">
               <Zap className="h-12 w-12 text-white mb-8" />
               <h3 className="text-2xl font-bold mb-6 italic tracking-tight">Our Mission</h3>
               <p className="text-blue-100 text-lg leading-relaxed">To provide performance-driven, space-saving, cost-effective and highly reliable power conversion solutions, backed by on-time, zero-defect production support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Bullets */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-xs font-bold text-blue-700 uppercase tracking-[0.3em] mb-4">Core Strengths</h2>
              <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Why OEMs Partner with Divotech</h3>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "HV Specialists", desc: "Expertise in High Voltage & High Current power conversion product designs." },
                { title: "Dynamic Range", desc: "HV output from 1W to 50kW+ at up to 130kV DC. High Current up to 100kW." },
                { title: "OEM Focus", desc: "Partnering with OEMs to develop, produce and support the optimum solution for each system." },
                { title: "Hyd Hub", desc: "Development and manufacturing facility in Hyderabad, India." }
              ].map((s, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="w-8 h-8 bg-blue-50 text-blue-700 flex items-center justify-center rounded-lg mb-6 font-bold text-xs">{i+1}</div>
                  <h4 className="font-bold text-slate-900 mb-2 uppercase text-sm tracking-tight">{s.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{s.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto text-center px-4">
           <h3 className="text-2xl font-bold text-slate-900 mb-8 italic">Ready to discuss your technical requirement?</h3>
           <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-4 bg-slate-900 text-white font-bold rounded-xl uppercase tracking-widest text-[11px] hover:bg-slate-800 transition-all shadow-lg">Request Consultation</button>
              <button className="px-8 py-4 bg-white border border-slate-200 text-slate-500 font-bold rounded-xl uppercase tracking-widest text-[11px] hover:bg-slate-50 transition-all">Download Brochure</button>
           </div>
        </div>
      </section>
    </div>
  );
}
