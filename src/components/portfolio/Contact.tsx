import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().min(1, "Subject required").max(150),
  message: z.string().trim().min(1, "Message required").max(2000),
});

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      toast.error(r.error.issues[0].message);
      return;
    }
    const body = `Hi Kartik,%0D%0A%0D%0A${encodeURIComponent(form.message)}%0D%0A%0D%0A— ${encodeURIComponent(
      form.name
    )} (${encodeURIComponent(form.email)})`;
    window.location.href = `mailto:Kartiksingh.kodebiz@gmail.com?subject=${encodeURIComponent(
      form.subject
    )}&body=${body}`;
    toast.success("Opening your email client...");
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="contact" className="relative px-4 sm:px-6 lg:px-12 py-20 sm:py-32">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="text-[10px] sm:text-xs font-mono-mod uppercase tracking-[0.25em] sm:tracking-[0.3em] text-primary mb-4">
            <span className="text-ink-soft mr-2">05</span> Contact
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl text-ink leading-tight mb-6 sm:mb-8">
            Let's build<br />
            <em className="text-primary">something good</em>.
          </h2>
          <p className="text-ink-soft text-base sm:text-lg font-light leading-relaxed mb-6 max-w-md">
            Have a project in mind, or just want to talk shop? Drop a note and I'll get back within 24 hours.
          </p>

          <a
            href="/Kartik_Singh_CV.pdf"
            download
            className="group relative inline-flex items-center gap-3 border border-primary text-primary hover:text-background px-6 py-3 text-sm font-mono-mod uppercase tracking-wider overflow-hidden transition-colors mb-10"
          >
            <span className="relative z-10">Download CV (PDF)</span>
            <span className="relative z-10 group-hover:translate-y-0.5 transition-transform">↓</span>
            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-0" />
          </a>

          <div className="space-y-4 font-mono-mod text-sm">
            {[
              ["Email", "Kartiksingh.kodebiz@gmail.com", "mailto:Kartiksingh.kodebiz@gmail.com"],
              ["Phone", "+91 8800756452", "tel:+918800756452"],
              ["LinkedIn", "kartik-singh-268465283", "https://linkedin.com/in/kartik-singh-268465283"],
              ["GitHub", "Infinity0-0", "https://github.com/Infinity0-0"],
            ].map(([k, v, href]) => (
              <a
                key={k}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center justify-between py-3 border-b border-ink/15 group hover:border-primary transition-colors"
              >
                <span className="text-ink-soft uppercase tracking-widest text-xs">{k}</span>
                <span className="text-ink group-hover:text-primary transition-colors flex items-center gap-2">
                  {v}
                  <span className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">↗</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-7 bg-ink text-background p-6 sm:p-8 md:p-12 space-y-5 sm:space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 opacity-10 -translate-y-1/4 translate-x-1/4">
            <svg viewBox="0 0 200 200" className="animate-spin-slow">
              <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" />
              <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" />
              <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" />
            </svg>
          </div>

          <div className="relative">
            <div className="text-xs font-mono-mod uppercase tracking-[0.3em] text-primary-glow mb-1">Inquiry</div>
            <h3 className="font-display text-3xl">Send a message</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6 relative">
            <Field label="Name" value={form.name} onChange={set("name")} maxLength={100} />
            <Field label="Email" type="email" value={form.email} onChange={set("email")} maxLength={255} />
          </div>
          <Field label="Subject" value={form.subject} onChange={set("subject")} maxLength={150} />
          <div className="relative">
            <label className="text-xs font-mono-mod uppercase tracking-widest text-background/60 block mb-2">
              Message
            </label>
            <textarea
              value={form.message}
              onChange={set("message")}
              maxLength={2000}
              rows={5}
              className="w-full bg-transparent border-b border-background/30 focus:border-primary outline-none py-2 text-background resize-none transition-colors"
            />
          </div>

          <button
            type="submit"
            className="group relative inline-flex items-center gap-3 bg-primary text-ink px-8 py-4 text-sm font-mono-mod uppercase tracking-wider overflow-hidden"
          >
            <span className="relative z-10">Send Message</span>
            <span className="relative z-10 group-hover:translate-x-1 transition-transform">→</span>
            <div className="absolute inset-0 bg-background translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </form>
      </div>
    </section>
  );
};

const Field = ({
  label,
  ...rest
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div>
    <label className="text-xs font-mono-mod uppercase tracking-widest text-background/60 block mb-2">{label}</label>
    <input
      {...rest}
      className="w-full bg-transparent border-b border-background/30 focus:border-primary outline-none py-2 text-background transition-colors"
    />
  </div>
);

export default Contact;
