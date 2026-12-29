import toast, { Toaster } from "react-hot-toast";
import { HiOutlineMail } from "react-icons/hi";
import { FiCopy } from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import SocialLinks from "./ui/SocialLinks";
import FadeIn from "./ui/FadeIn";
import { contactData } from "../data/contact";
import { copyText } from "../utils/clipboard";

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
    <section id={contactData.sectionId} className="border-y border-line bg-surface py-12 sm:py-16">
      <Toaster position="top-right" toastOptions={{ duration: 2800 }} />
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          eyebrow={contactData.eyebrow}
          title={contactData.title}
          subtitle={contactData.description}
        />

        <FadeIn>
          <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-bg p-6 text-center shadow-card sm:p-10">
            <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface text-2xl text-accent">
              <HiOutlineMail aria-hidden="true" />
            </div>
            <p className="break-all font-display text-2xl font-semibold text-ink sm:text-3xl">
              {contactData.email.address}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button as="a" href={`mailto:${contactData.email.address}`}>
                Send Email
              </Button>
              <Button type="button" variant="secondary" onClick={handleCopyEmail} aria-label="Copy email address">
                <FiCopy aria-hidden="true" />
                Copy Email
              </Button>
            </div>

            <p className="mt-8 text-sm text-muted">{contactData.socialTitle}</p>
            <SocialLinks links={contactData.socialLinks} className="mt-4 justify-center" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
