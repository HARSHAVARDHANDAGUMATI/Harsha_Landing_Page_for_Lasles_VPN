import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import footerLogo from '../../assets/Images/footer logo.png'

const footerColumns = [
  {
    title: 'Product',
    links: ['Download', 'Pricing', 'Locations', 'Server', 'Countries', 'Blog'],
  },
  {
    title: 'Engage',
    links: ['LaslesVPN ?', 'FAQ', 'Tutorials', 'About Us', 'Privacy Policy', 'Terms of Service'],
  },
  {
    title: 'Earn Money',
    links: ['Affiliate', 'Become Partner'],
  },
]

const socialLinks = [
  { icon: FaFacebookF, label: 'Facebook' },
  { icon: FaTwitter, label: 'Twitter' },
  { icon: FaInstagram, label: 'Instagram' },
  { icon: FaLinkedinIn, label: 'LinkedIn' },
]

function FooterBrand() {
  return (
    <a href="#hero" className="flex items-center gap-[10px]" aria-label="Go to top of LaslesVPN page">
      <img
        src={footerLogo}
        alt="LaslesVPN logo"
        className="h-[40px] w-[39px] object-contain"
      />
      <span className="text-[20px] font-medium leading-6 text-[#0b132a]">
        Lasles<span className="font-bold">VPN</span>
      </span>
    </a>
  )
}

function Footer() {
  return (
    <footer className="bg-[#f8f8f8] pb-[50px] pt-[63px] lg:pb-[80px]">
      <div className="section-shell grid gap-12 lg:grid-cols-[340px_1fr] lg:justify-between">
        <div className="max-w-[340px]">
          <FooterBrand />
          <p className="mt-[20px] max-w-[340px] text-[16px] leading-[30px] text-[#4f5665]">
            <span className="font-medium">LaslesVPN</span> is a private virtual network that has unique features and has high security.
          </p>

          <div className="mt-[30px] flex items-center gap-[20px]">
            {socialLinks.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#social"
                className="flex h-[33.6px] w-[33.6px] items-center justify-center rounded-full bg-white text-[#f53838] shadow-[0_13px_18px_rgba(17,19,35,0.08)]"
                aria-label={`${label} social link`}
              >
                <Icon className="text-[12px]" />
              </a>
            ))}
          </div>

          <p className="mt-[30px] text-[16px] leading-[30px] text-[#afb5c0]">©2020LaslesVPN</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[74px_123px_121px] lg:justify-end lg:gap-[126px]">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[18px] font-medium leading-[30px] text-[#0b132a]">{column.title}</h3>
              <ul className="mt-5 space-y-[10px]">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#footer" className="text-[16px] leading-[30px] text-[#4f5665]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
