import toast, { Toaster } from "react-hot-toast";
import { HiOutlineMail } from "react-icons/hi";
import { FiCopy } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import FadeIn from "./ui/FadeIn";
import { contactData } from "../data/contact";
import { copyText } from "../utils/clipboard";

const socialIcons = {
  github: FaGithub,
  twitter: FaTwitter,
  linkedin: FaLinkedin,
};

export default function Contact() {
  const handleCopyEmail = async () => {
    try {
      await copyText(contactData.email.address);
      toast.success(contactData.email.copySuccess);
    } catch {
      toast.error(contactData.email.copyError);
    }
  };

  return (
    <section id={contactData.sectionId} className="border-y border-line bg-bg py-12 sm:py-16 dark:bg-surface">
      <Toaster position="top-right" toastOptions={{ duration: 2800 }} />
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          eyebrow={contactData.eyebrow}
          title={contactData.title}
          subtitle={contactData.description}
        />

        <FadeIn>
          <div className="card-lift mx-auto max-w-3xl rounded-3xl border border-line bg-surface p-6 text-center shadow-card sm:p-10">
            <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-bg text-2xl text-accent">
              <HiOutlineMail aria-hidden="true" />
            </div>

            <a
              href={`mailto:${contactData.email.address}`}
              aria-label={contactData.email.address}
              className="inline-flex min-h-[44px] max-w-full flex-wrap items-center justify-center font-display text-2xl font-semibold text-ink transition duration-[180ms] hover:text-accent sm:text-3xl"
            >
              {contactData.email.address.split("@")[0]}@
              <wbr />
              {contactData.email.address.split("@")[1]}
            </a>

            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button as="a" href={`mailto:${contactData.email.address}`} className="w-full sm:w-auto">
                {contactData.email.buttonLabel}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="w-full sm:w-auto"
              >
                <FiCopy aria-hidden="true" />
                Copy Email
              </Button>
            </div>

            <p className="mt-8 text-sm text-muted">{contactData.socialTitle}</p>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {contactData.socialLinks.map((link) => {
                const Icon = socialIcons[link.id];
                return (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} (opens in a new tab)`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-button border border-line bg-bg px-4 py-2 text-sm font-semibold text-ink transition duration-[180ms] hover:border-accent hover:bg-elevated hover:text-accent"
                    >
                      {Icon ? <Icon aria-hidden="true" /> : null}
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
