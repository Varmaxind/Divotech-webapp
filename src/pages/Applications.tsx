import { Helmet } from "react-helmet-async";
import { motion } from "motion/react";
import {
  Zap, Target, Search, FlaskConical, Hammer, Shield, Sliders, ArrowRight, Layers, HelpCircle,
  Factory, Atom, Microscope, ScanSearch, Cpu, Leaf, Orbit, Network, Wrench, Phone, Mail
} from "lucide-react";
import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";

interface Product {
  id: string;
  name: string;
  applications: string[];
}

interface ApplicationSection {
  id: string;
  title: string;
  iconName: string;
  desc: string;
  bullets: string[];
  keywords: string;
  details?: string;
  pinned?: boolean;
}

const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap, Target, Search, FlaskConical, Hammer, Shield, Sliders, ArrowRight, Layers,
  Factory, Atom, Microscope, ScanSearch, Cpu, Leaf, Orbit, Network, Wrench
};

const META_DESCRIPTION =
  "Divotech designs and manufactures regulated high voltage DC power supplies for semiconductor fabrication, industrial processing, analytical instrumentation, inspection systems, environmental technologies, and research applications. Custom HV solutions available.";

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");

export default function Applications() {
  const [products, setProducts] = useState<Product[]>([]);
  const [sections, setSections] = useState<ApplicationSection[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/products").then(res => res.json()),
      fetch("/api/applications").then(res => res.json())
    ])
      .then(([productsData, appsData]) => {
        setProducts(productsData);
        setSections(appsData);
      })
      .catch(() => {});
  }, []);

  // Products link to a section by name. Older records use the short legacy
  // names (e.g. "Vacuum & Plasma"), which match the section id, while newer
  // ones may use the full title, so accept either.
  const getMatchingProducts = (section: ApplicationSection) => {
    const keys = new Set([normalize(section.title), normalize(section.id)]);
    return products.filter(p => p.applications?.some(app => keys.has(normalize(app))));
  };

  const keywords = sections.map(s => s.keywords).filter(Boolean).join(", ");

  return (
    <div className="bg-slate-50 min-h-screen">
      <Helmet>
        <title>HV Applications | Divo Technologies</title>
        <meta name="description" content={META_DESCRIPTION} />
        {keywords && <meta name="keywords" content={keywords} />}
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mb-16">
          <span className="text-blue-700 font-bold text-[10px] uppercase tracking-[0.3em] block mb-4">Applications</span>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-tight uppercase italic tracking-tighter">
            Regulated High Voltage <span className="text-blue-700">DC Power Supplies</span>
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed font-semibold">
            Divotech’s regulated high voltage DC power supplies are used across industrial processing, analytical instrumentation, inspection systems, semiconductor manufacturing, environmental technologies, and advanced research. Our solutions deliver high stability, low ripple, fast response, and long-term reliability for demanding applications requiring precise high voltage control.
          </p>
        </div>

        {/* Icon cards: 2 columns on desktop, 1 column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {sections.map((section) => {
            const Icon = IconMap[section.iconName] || HelpCircle;
            const matchedSystems = getMatchingProducts(section);

            return (
              <motion.article
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 lg:p-10 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col group hover:border-blue-200 hover:shadow-md transition-all duration-300"
              >
                <div className="w-14 h-14 bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center justify-center rounded-2xl mb-6">
                  <Icon className="h-7 w-7" />
                </div>

                <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight mb-3">
                  {section.title}
                </h2>

                <p className="text-slate-500 text-sm leading-relaxed font-medium mb-6">{section.desc}</p>

                {section.details && (
                  <p className="text-slate-500 text-xs leading-relaxed mb-6 border-l-2 border-blue-200 pl-4">{section.details}</p>
                )}

                {section.bullets?.length > 0 && (
                  <div className="mb-6">
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">Applications</div>
                    <ul className="flex flex-wrap gap-2">
                      {section.bullets.map((b) => (
                        <li key={b} className="bg-slate-50 px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-600 border border-slate-100">{b}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-auto pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  {matchedSystems.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] min-w-0">
                      <Layers className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                      {matchedSystems.map(prod => (
                        <Link key={prod.id} to={`/product/${prod.id}`} className="font-bold text-slate-600 hover:text-blue-600 transition-colors">
                          {prod.name}
                        </Link>
                      ))}
                    </div>
                  ) : <span />}
                  <Link to="/contact" className="text-[10px] text-blue-600 font-black uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform">
                    Get Application Quote &rarr;
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Custom High Voltage Solutions */}
        <div className="mt-20 bg-slate-900 rounded-[3rem] p-10 lg:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-700/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-14 h-14 bg-white/10 text-blue-400 flex items-center justify-center rounded-2xl mb-6">
                <Wrench className="h-7 w-7" />
              </div>
              <h2 className="text-3xl font-extrabold mb-6 italic tracking-tight uppercase">
                Custom <span className="text-blue-400 font-sans tracking-normal not-italic">HV</span> Solutions
              </h2>
              <p className="text-slate-400 text-base leading-relaxed mb-4 font-medium">
                There are virtually hundreds of applications where Divotech’s high voltage technology can be utilized. When standard products do not meet application requirements, Divotech offers custom electrical and mechanical designs tailored to specific voltage, current, cooling, and protection needs.
              </p>
              <p className="text-slate-400 text-base leading-relaxed mb-8 font-medium">
                Our engineering team will work closely with you to develop the optimal high voltage power solution for your application.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white font-bold rounded-xl uppercase tracking-widest text-[11px] hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/10">
                <Sliders className="h-4 w-4" /> Discuss Your Application with Our HV Experts
              </Link>
            </div>
            <div className="space-y-4 lg:justify-self-end">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Can’t find a suitable product in our catalog?</div>
              <a href="tel:+914040048466" className="flex items-center gap-3 text-lg font-bold hover:text-blue-400 transition-colors">
                <Phone className="h-5 w-5 text-blue-400" /> 040-40048466
              </a>
              <a href="mailto:sales@divotech.in" className="flex items-center gap-3 text-lg font-bold hover:text-blue-400 transition-colors">
                <Mail className="h-5 w-5 text-blue-400" /> sales@divotech.in
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
