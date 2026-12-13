import { MessageCircle } from "lucide-react";

import MumbaiTime from "./MumbaiTime";
import { contact } from "@/app/portfolio-data";

const profiles = [
  {
    name: "GitHub",
    href: "https://github.com/raj0811",
    path: "M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.7 7.7 0 0 1 8 4.23c.68 0 1.36.09 2 .27 1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.26.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/raj-barmaiya-40885221b/",
    path: "M0 1.15C0 .52.52 0 1.17 0h13.66C15.48 0 16 .52 16 1.15v13.7c0 .63-.52 1.15-1.17 1.15H1.17C.52 16 0 15.48 0 14.85zM4.94 13.4V6.17H2.54v7.23zM3.74 5.18c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.26-1.35-1.26s-1.37.55-1.37 1.26c0 .7.52 1.25 1.34 1.25zM13.6 13.4V9.25c0-2.22-1.19-3.25-2.77-3.25-1.28 0-1.85.7-2.17 1.2V6.17H6.25c.03.68 0 7.23 0 7.23h2.41V9.36c0-.22.02-.43.08-.59.17-.43.57-.88 1.23-.88.87 0 1.21.66 1.21 1.63v3.88z",
  },
];

export const email = "rpbarmaiya@gmail.com";
export const phone = "+91 70000 61754";

export function WhatsAppLink({ label = "WhatsApp" }: { label?: string }) {
  return (
    <a className="action" href={`https://wa.me/${phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
      <MessageCircle aria-hidden="true" className="size-[17px] shrink-0" />
      {label}
    </a>
  );
}

export function SocialLinks() {
  return profiles.map(({ name, href, path }) => (
    <a className="action" key={name} href={href}>
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[17px] shrink-0 fill-current"><path d={path} /></svg>
      {name}
    </a>
  ));
}

export default function Contact() {
  return (
    <footer id="contact">
      <div className="cta">
        <h2><span className="avatar" aria-hidden="true">RB</span><span>Let’s build<br />something reliable</span></h2>
        <p className="sr-only">Let’s talk tech. Feel free to reach out about backend engineering, payments or e-commerce. I’m happy to help.</p>
        <div className="divider">
          <a className="magnet" href={`mailto:${email}`}><span className="round blue fill">Get in touch</span></a>
        </div>
        <div className="contact">
          <a className="pill on-dark fill" href={`mailto:${email}`}>{email}</a>
          <a className="pill on-dark fill" href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>
          <a className="pill on-dark fill" href={`https://wa.me/${phone.replace(/\D/g, "")}`}>WhatsApp</a>
        </div>
        <div className="bottom">
          <div className="flex flex-wrap gap-x-12 gap-y-4">
            <div><span className="label">Version</span>© 2026 Raj Barmaiya</div>
            <div><span className="label">Local time</span><MumbaiTime /></div>
          </div>
          <div><span className="label">Socials</span><div className="soc flex-wrap">
            {profiles.map(({ name, href }) => <a key={name} href={href}>{name}</a>)}
            <a href={`https://wa.me/${phone.replace(/\D/g, "")}`}>WhatsApp</a>
            <a href={contact.resume} target="_blank" rel="noopener noreferrer">Resume</a>
          </div></div>
        </div>
      </div>
    </footer>
  );
}
