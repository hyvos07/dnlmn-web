import { FileText, Mail } from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '@/components/icons/SocialIcons';
import { socialLinks } from '@/lib/social';

export default function Social() {
  return (
    <ul className="flex flex-wrap gap-3 sm:gap-6 text-zinc-200 mt-1.5">
      <li className="p-1">
        <a className="group relative inline-flex rounded-lg text-zinc-300 hover:text-zinc-100 duration-300" href={socialLinks.github} target="_blank" aria-label="Github">
          <GitHubIcon width={26} height={26} className="stroke-current sm:w-7 sm:h-7" aria-hidden="true" />
          <div className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 rounded bg-zinc-800 px-2 py-1 text-xs whitespace-nowrap opacity-0 transition-opacity pointer-events-none group-hover:opacity-100">
            Github
          </div>
        </a>
      </li>
      <li className="p-1">
        <a className="group relative inline-flex rounded-lg text-zinc-300 hover:text-zinc-100 duration-300" href={socialLinks.linkedin} target="_blank" aria-label="LinkedIn">
          <LinkedInIcon width={26} height={26} className="stroke-current sm:w-7 sm:h-7" aria-hidden="true" />
          <div className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 rounded bg-zinc-800 px-2 py-1 text-xs whitespace-nowrap opacity-0 transition-opacity pointer-events-none group-hover:opacity-100">
            LinkedIn
          </div>
        </a>
      </li>
      <li className="p-1">
        <a className="group relative inline-flex rounded-lg text-zinc-300 hover:text-zinc-100 duration-300" href={socialLinks.instagram} target="_blank" aria-label="Instagram">
          <InstagramIcon width={24} height={24} className="sm:w-7 sm:h-7" aria-hidden="true" />
          <div className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 rounded bg-zinc-800 px-2 py-1 text-xs whitespace-nowrap opacity-0 transition-opacity pointer-events-none group-hover:opacity-100">
            Instagram
          </div>
        </a>
      </li>
      <li className="p-1">
        <a className="group relative inline-flex rounded-lg text-zinc-300 hover:text-zinc-100 duration-300" href="https://docs.google.com/document/d/10mnUjUjKWp9L2lqlMg3ukI3YosSuUOoIwBpSsa4VICA" target="_blank" aria-label="Resume">
          <FileText size={26} className="sm:w-7 sm:h-7" />
          <div className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 rounded bg-zinc-800 px-2 py-1 text-xs whitespace-nowrap opacity-0 transition-opacity pointer-events-none group-hover:opacity-100">
            Resume
          </div>
        </a>
      </li>
      <li className="p-1">
        <a className="group relative inline-flex rounded-lg text-zinc-300 hover:text-zinc-100 duration-300" href="mailto:hey@dnlmn.dev" target="_blank" aria-label="Email">
          <Mail size={26} className="sm:w-7 sm:h-7" />
          <div className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 rounded bg-zinc-800 px-2 py-1 text-xs whitespace-nowrap opacity-0 transition-opacity pointer-events-none group-hover:opacity-100">
            Email
          </div>
        </a>
      </li>
    </ul>
  );
}
