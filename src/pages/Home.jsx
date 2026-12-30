import BrochureLink from '../components/BrochureLink';
import CallButton from '../components/CallButton';
import HeroSection from '../components/HeroSection';
import SectionTitle from '../components/SectionTitle';
import { Link } from 'react-router-dom';
import { propertyInfo, galleryImages } from '../data/propertyData';
import { CheckCircle, ArrowRight, Star, Shield, TrendingUp, Eye } from 'lucide-react';

export default function Home() {
  const { locationAdvantages, approvalDetails, rera } = propertyInfo;

  return (
    <div className="bg-[#0d0d1a] w-full">

      <HeroSection />

      {/* ══ APPROVALS STRIP (moved out of hero) ══ */}
      <section className="border-y border-white/10 bg-[#0a0a14] px-4 py-5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-2 text-orange-400 font-semibold">
            <Shield size={14} /> DTCP Approved — {approvalDetails.lpNo}
          </span>
          <a href={rera.website} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-green-400 font-semibold hover:underline">
            <CheckCircle size={14} /> RERA Regd. No. {rera.registrationNo}
          </a>
          <span className="text-gray-300">Spot Registration</span>
          <span className="text-gray-300">Bank Loan Available</span>
          <span className="text-gray-400">{approvalDetails.syNo} — {approvalDetails.village}</span>
          <BrochureLink iconSize={14} label="Brochure" className="text-gray-300 hover:text-white" />
        </div>
      </section>

      {/* ══ STATS STRIP ══ */}
      <section className="bg-orange-500 py-10 sm:py-12 px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-orange-400/40">
          {[
            { val: 'NH 65',  label: 'Mumbai Highway Access' },
            { val: 'NIMZ',   label: 'National Manufacturing Zone' },
            { val: '2 Min',  label: 'Kohir X Roads' },
            { val: '100%',   label: 'DTCP Legal Clearance' },
          ].map(stat => (
            <div key={stat.label} className="text-white text-center px-4 sm:px-8 py-2">
              <p className="text-3xl sm:text-4xl font-black mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{stat.val}</p>
              <p className="text-xs font-semibold opacity-80 tracking-wider uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ ABOUT PROJECT ══ */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <p className="text-orange-400 text-xs tracking-[5px] uppercase font-bold mb-4">About The Project</p>
            <h2
              className="text-3xl sm:text-4xl font-black mb-6 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              <span className="text-white">ABIVYA GROUP</span><br />
              <span className="text-orange-400">DTCP Approved Layout</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4 text-sm sm:text-[15px]">
              NIMZ CITY is a premium DTCP approved residential villa plots project by Abivya Group, strategically located
              beside the National Investment and Manufacturing Zone (NIMZ) at Kohir, Sangareddy District, Telangana.
            </p>
            <p className="text-gray-400 leading-relaxed mb-7 text-sm sm:text-[15px]">
              Plan in <strong className="text-orange-400">Sy.No. 65/P of Venkatapur Grampanchayat, Kohir Mandal, Sangareddy District</strong> —
              legally approved plots with excellent connectivity to Mumbai Highway (NH 65).
            </p>
            <Link to="/projects" className="btn-gold px-8 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase inline-flex items-center gap-2 shadow-lg shadow-orange-500/25">
              Explore Layout <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-6 md:mt-0">
            <div className="rounded-2xl overflow-hidden border border-orange-500/20 shadow-2xl shadow-orange-500/5">
              <img
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"
                alt="NIMZ CITY Villa"
                className="w-full h-56 sm:h-72 md:h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══ WHY NIMZ CITY ══ */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12">
        <SectionTitle kicker="Why NIMZ CITY" title="Smart Investment," highlight="Assured Growth" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-7">
          {[
            {
              icon: <Shield size={34} className="text-orange-400" />,
              title: "100% Legal & Secure",
              desc: "DTCP approved layout with clear title. No disputes, no hidden charges.",
            },
            {
              icon: <TrendingUp size={34} className="text-orange-400" />,
              title: "High Appreciation",
              desc: "Located beside NIMZ — National Investment & Manufacturing Zone. 930 acres Food Processing SEZ adjacent to the project.",
            },
            {
              icon: <Star size={34} className="text-orange-400" />,
              title: "Premium Amenities",
              desc: "40' & 33' CC Roads, Compound Wall, Underground Drainage, Children Park, 24×7 Security and more.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-[#0a0a14] border border-orange-500/20 rounded-2xl p-7 sm:p-8
                         hover:border-orange-500/50 hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1
                         transition-all duration-300 group"
            >
              <div className="mb-5 p-3.5 bg-orange-500/10 rounded-xl inline-block group-hover:bg-orange-500/20 transition-colors">
                {card.icon}
              </div>
              <h3
                className="text-white font-bold text-xl mb-3"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {card.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ LOCATION (short — full list and map are on the Location page) ══ */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#070710]">
        <SectionTitle kicker="Connectivity" title="Location" highlight="Advantages" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {locationAdvantages.slice(0, 4).map(item => (
            <div key={item.desc} className="bg-[#0d0d1a] border border-orange-500/15 rounded-2xl p-6 text-center">
              <p className="text-orange-400 text-lg font-black mb-1">{item.time}</p>
              <p className="text-gray-300 text-sm font-medium leading-snug">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link to="/location" className="btn-outline-gold px-8 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase inline-block">
            View Map &amp; All Distances
          </Link>
        </div>
      </section>

      {/* ══ GALLERY PREVIEW ══ */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12">
        <SectionTitle kicker="Visual Tour" title="Project" highlight="Gallery" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 mb-10">
          {galleryImages.slice(0, 6).map((img, i) => (
            <Link
              key={img.id}
              to="/gallery"
              className={`gallery-item group relative rounded-2xl overflow-hidden border border-orange-500/10
                         hover:border-orange-500/50 transition-all duration-300 ${
                i === 0 ? 'col-span-2 h-40 sm:h-56 lg:h-72' : 'h-36 sm:h-44 lg:h-56'
              }`}
            >
              <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                <p className="text-white text-xs font-semibold">{img.title}</p>
                <div className="bg-orange-500 rounded-full p-1.5">
                  <Eye size={14} className="text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/gallery"
            className="btn-gold px-10 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase inline-flex items-center gap-2 shadow-lg shadow-orange-500/25"
          >
            View Full Gallery <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section
        className="py-20 sm:py-28 px-4 relative overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-[#0d0d1a]/88" />
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <p className="text-orange-400 text-xs tracking-[5px] uppercase font-bold mb-4">Limited Plots Available</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Book Your Dream Plot Today
          </h2>
          <p className="text-orange-300 italic mb-10 text-base">— "NIMZ Advantage, Assured Growth" —</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CallButton
              className="btn-gold px-10 py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase flex items-center gap-2 shadow-lg shadow-orange-500/30 w-full sm:w-auto justify-center" />
          </div>
        </div>
      </section>

    </div>
  );
}
