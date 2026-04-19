import Link from "next/link";

const footerCols = [
  {
    heading: "Experience",
    links: ["First Flight", "Groups", "Corporate", "Private Events", "Gift Vouchers"],
  },
  {
    heading: "Company",
    links: ["About iFLY India", "The Command Team", "Careers", "Franchising", "Venue Scouting"],
  },
  {
    heading: "Support",
    links: ["FAQ", "Contact Us", "Safety", "Policies", "Privacy Policy"],
  },
  {
    heading: "Connect",
    links: ["Instagram", "Facebook", "YouTube", "TikTok"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1E1801] border-t border-orange/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {footerCols.map((col) => (
            <div key={col.heading}>
              <h4 className="font-barlow font-bold text-orange text-xs tracking-widest uppercase mb-5">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-ifly-white/60 hover:text-orange font-barlow text-sm tracking-wide transition-colors duration-200"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Logo + tagline */}
        <div className="border-t border-ifly-white/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="font-barlow font-black text-2xl tracking-wider uppercase text-ifly-white">
            i<span className="text-orange">FLY</span>{" "}
            <span className="font-normal text-lg">India</span>
          </span>
          <p className="text-ifly-white/40 font-barlow text-xs tracking-widest">
            © 2025 iFLY India. Powered by iFLY Holdings LLC. Maintaining the highest safety
            standards in accordance with the IBA.
          </p>
        </div>
      </div>
    </footer>
  );
}
