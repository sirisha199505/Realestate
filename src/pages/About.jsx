import BrochureLink from '../components/BrochureLink';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Shield, FileCheck } from 'lucide-react';
import CallButton from '../components/CallButton';
import { propertyInfo } from '../data/propertyData';
import { LAYOUT_INFO } from '../data/layoutData';

export default function About() {
  const { approvalDetails: ap, rera, contact, projectHighlights } = propertyInfo;

  const facts = [
    ['Project',          'NIMZ City — residential villa plots'],
    ['Location',         `${ap.syNo}, ${ap.village}, ${ap.mandal}, ${ap.district}`],
    ['DTCP approval',    ap.lpNo],
    ['RERA registration', `${rera.registrationNo} (valid ${rera.validFrom} – ${rera.validUpto})`],
    ['Total site area',  LAYOUT_INFO.totalSiteArea],
    ['Plots',            `${LAYOUT_INFO.plots} plots`],
    ['Roads',            propertyInfo.roads],
  ];

  return (
    <div className="bg-[#0d0d1a] min-h-screen pb-20">
      <div className="px-4 sm:px-8 py-12 max-w-5xl mx-auto">

        {/* Intro */}
        <p className="text-orange-400 text-xs tracking-[4px] uppercase font-bold mb-3">About us</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-white">Abivya Group</h1>
        <p className="text-gray-300 text-base leading-relaxed mt-4 max-w-3xl">
          Abivya Group is the developer of <span className="text-white font-semibold">NIMZ City</span>, a DTCP approved
          residential villa-plot layout in Venkatapur, Kohir, Sangareddy District — right beside the National
          Investment and Manufacturing Zone (NIMZ). Our aim is simple: clear-titled, legally approved plots with
          proper roads and amenities, in a location set to grow.
        </p>
        <p className="text-orange-300 italic mt-3">{propertyInfo.subTagline}</p>

        {/* Approvals + facts */}
        <div className="grid md:grid-cols-2 gap-10 mt-12">
          <div>
            <h2 className="text-white font-semibold text-lg mb-4">The project at a glance</h2>
            <dl className="divide-y divide-white/5 border-y border-white/5 text-sm">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[140px_1fr] gap-4 py-3">
                  <dt className="text-gray-500">{k}</dt>
                  <dd className="text-gray-200">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="text-white font-semibold text-lg mb-4">Why NIMZ City</h2>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex gap-3"><Shield size={16} className="text-orange-400 flex-shrink-0 mt-0.5" />
                DTCP approved layout and registered with {rera.authority} ({rera.shortAuthority}).</li>
              <li className="flex gap-3"><FileCheck size={16} className="text-orange-400 flex-shrink-0 mt-0.5" />
                {propertyInfo.badge1} · {propertyInfo.badge2}.</li>
              <li className="flex gap-3"><MapPin size={16} className="text-orange-400 flex-shrink-0 mt-0.5" />
                Beside NIMZ, very close to the Mumbai Highway (NH 65) and 2 minutes from Kohir X Roads.</li>
            </ul>

            <h3 className="text-gray-400 text-sm font-semibold mt-8 mb-3">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {projectHighlights.map(h => (
                <span key={h.title} className="text-xs text-gray-300 border border-white/10 rounded-full px-3 py-1">
                  {h.title}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Office + contact */}
        <div className="mt-14 border border-white/10 rounded-lg p-6 grid sm:grid-cols-2 gap-6 text-sm">
          <div>
            <h2 className="text-white font-semibold mb-2">Office</h2>
            <p className="text-gray-400 flex gap-2"><MapPin size={15} className="text-orange-400 flex-shrink-0 mt-0.5" />{contact.officeAddress}</p>
            <p className="text-gray-400 flex gap-2 mt-2"><Clock size={15} className="text-orange-400 flex-shrink-0 mt-0.5" />{contact.officeHours}</p>
          </div>
          <div className="flex flex-col sm:items-end justify-center gap-3">
            <CallButton className="btn-gold px-6 py-3 rounded-xl text-sm font-bold tracking-wider uppercase" />
            <BrochureLink iconSize={14} className="text-gray-300 hover:text-white" />
            <Link to="/layout-plan" className="text-orange-400 hover:underline">See plot availability →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
