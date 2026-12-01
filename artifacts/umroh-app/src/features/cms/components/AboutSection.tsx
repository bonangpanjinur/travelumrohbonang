import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import aboutImg from "@/assets/about-madinah.jpg";
import { supabase } from "@/shared/integrations/supabase/client";

interface AboutFeature {
  icon?: string;
  title: string;
}

interface AboutPartner {
  initials: string;
  name: string;
  role: string;
}

interface AboutSettings {
  title: string;
  title_highlight: string;
  description: string;
  image_url: string;
  features: AboutFeature[];
  partners: AboutPartner[];
}

const fallbackAbout: AboutSettings = {
  title: "Mengapa Memilih",
  title_highlight: "Vins Tour Travel",
  description:
    "Kami adalah travel umroh terpercaya dengan pengalaman lebih dari 15 tahun melayani jemaah dari seluruh Indonesia.",
  image_url: "",
  features: [
    { icon: "check-circle", title: "Berpengalaman 15+ Tahun" },
    { icon: "shield-check", title: "Izin Resmi Kemenag" },
    { icon: "users", title: "10,000+ Jemaah Puas" },
    { icon: "star", title: "Rating 4.9/5" },
  ],
  partners: [],
};

const AboutSection = () => {
  const [about, setAbout] = useState<AboutSettings>(fallbackAbout);

  useEffect(() => {
    let cancelled = false;

    const loadAbout = async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("category", "appearance")
        .eq("key", "about")
        .maybeSingle();

      if (cancelled || error || !data?.value || typeof data.value !== "object") return;

      const value = data.value as Partial<AboutSettings>;
      setAbout({
        ...fallbackAbout,
        ...value,
        features: Array.isArray(value.features) ? value.features : fallbackAbout.features,
        partners: Array.isArray(value.partners) ? value.partners : fallbackAbout.partners,
      });
    };

    loadAbout();
    const channel = supabase
      .channel("frontend-about-settings")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "site_settings", filter: "key=eq.about" },
        loadAbout,
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <section id="tentang" className="section-padding bg-primary relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 islamic-pattern pointer-events-none" />
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={about.image_url || aboutImg}
                alt="Interior Masjid Nabawi"
                className="w-full h-[400px] lg:h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl p-6 shadow-xl border border-gold/20 hidden md:block">
              <div className="text-3xl font-display font-bold text-gold">15+</div>
              <div className="text-sm text-muted-foreground">Tahun Pengalaman</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-gold uppercase tracking-widest">
              Tentang Kami
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mt-3 mb-6">
              {about.title} <span className="text-gold">{about.title_highlight}</span>
            </h2>
            <p className="text-primary-foreground/80 mb-8 leading-relaxed whitespace-pre-line">
              {about.description}
            </p>

            <div className="grid gap-3">
              {about.features.map((item, index) => (
                <div key={`${item.title}-${index}`} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-primary-foreground/90 text-sm">{item.title}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {about.partners.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 border-t border-primary-foreground/15 pt-10"
          >
            <div className="text-center mb-8">
              <span className="text-xs font-semibold text-gold uppercase tracking-[0.24em]">
                Mitra Pendukung
              </span>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-primary-foreground mt-2">
                Bersama Mitra Berpengalaman
              </h3>
              <p className="text-primary-foreground/70 text-sm mt-3 max-w-2xl mx-auto">
                Perjalanan ibadah Anda didukung oleh perusahaan dan layanan yang berpengalaman di bidangnya.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {about.partners.map((partner) => (
                <div
                  key={partner.name}
                  className="flex items-center gap-4 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5"
                >
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-gold text-primary flex items-center justify-center font-display font-bold text-lg shadow-lg">
                    {partner.initials}
                  </div>
                  <div>
                    <h4 className="text-primary-foreground font-semibold">{partner.name}</h4>
                    <p className="text-primary-foreground/70 text-sm mt-1">{partner.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default AboutSection;
