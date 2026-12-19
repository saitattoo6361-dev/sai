import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  CheckCircle2,
  Copy,
  ImagePlus,
  MessageCircle,
  RotateCcw,
  Share2,
  Trash2,
} from 'lucide-react';
import { STUDIO_INFO, TATTOO_SERVICES } from '../data/studioData';

interface BookingSectionProps {
  preselectedService: string;
  preselectedIdea: string;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  idea: string;
}

interface BookingErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  preferredDate?: string;
  idea?: string;
}

interface SubmittedEnquiry extends BookingFormState {
  referenceFileName?: string;
  submittedAt: string;
}

export function BookingSection({
  preselectedService,
  preselectedIdea,
}: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    email: '',
    service: preselectedService || TATTOO_SERVICES[0].title,
    preferredDate: '',
    idea: preselectedIdea || '',
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [referencePreviewUrl, setReferencePreviewUrl] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setSubmitted(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedIdea) {
      setForm((prev) => ({ ...prev, idea: preselectedIdea }));
      setSubmitted(null);
    }
  }, [preselectedIdea]);

  // Revoke object URL on unmount or file change
  useEffect(() => {
    return () => {
      if (referencePreviewUrl) URL.revokeObjectURL(referencePreviewUrl);
    };
  }, [referencePreviewUrl]);

  const validate = (): BookingErrors => {
    const next: BookingErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!digits || digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      next.service = 'Please select a tattoo service.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please select a preferred date.';
    }
    if (!form.idea.trim() || form.idea.trim().length < 10) {
      next.idea = 'Please describe your tattoo idea (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof BookingFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (referencePreviewUrl) URL.revokeObjectURL(referencePreviewUrl);
    setReferenceFile(file);
    setReferencePreviewUrl(URL.createObjectURL(file));
  };

  const removeReferenceFile = () => {
    if (referencePreviewUrl) URL.revokeObjectURL(referencePreviewUrl);
    setReferenceFile(null);
    setReferencePreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitted({
      ...form,
      referenceFileName: referenceFile?.name,
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    });
  };

  const buildWhatsAppMessage = (data: SubmittedEnquiry | BookingFormState) => {
    const lines = [
      `*SAI TATOO — Appointment Request*`,
      ``,
      `Name: ${data.fullName || 'Not specified'}`,
      `Phone: ${data.phone || 'Not specified'}`,
      `Email: ${data.email || 'Not specified'}`,
      `Service: ${data.service}`,
      `Preferred Date: ${data.preferredDate || 'Flexible'}`,
      `Tattoo Idea: ${data.idea || 'Will share details in chat'}`,
    ];
    const refName =
      'referenceFileName' in data ? data.referenceFileName : referenceFile?.name;
    if (refName) {
      lines.push(`Reference Image: ${refName} (will attach here)`);
    }
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage(submitted));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const liveDraftWhatsAppHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildWhatsAppMessage(form)
  )}`;

  return (
    <section
      id="booking"
      className="bg-[#F7F6F3] text-[#111111] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#9E7A38] mb-3">
                Private Consultations
              </p>
              <h2 className="text-[#111111] text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.15] text-balance">
                Let&apos;s Create Something Timeless.
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#4A4640] max-w-md">
                Share your vision, preferred placement, and date. Once submitted, send or share
                your formatted appointment request straight via WhatsApp to{' '}
                <strong className="text-[#111111] font-bold tabular-nums">
                  {STUDIO_INFO.phoneDisplay}
                </strong>
                .
              </p>
            </div>

            <div className="mt-10 space-y-5 text-sm">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7A38] mb-1">
                  Instant WhatsApp Booking
                </p>
                <p className="text-[#59554D] leading-relaxed">
                  After submitting the form, tap Send on WhatsApp to message the studio directly
                  with all your details. If you selected a reference photo, you can attach it in
                  the WhatsApp chat.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7A38] mb-1">
                  Studio Location &amp; Phone
                </p>
                <p className="text-[#111111] font-medium">{STUDIO_INFO.area}</p>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-block mt-1 text-[#4A4640] hover:text-[#9E7A38] transition-colors tabular-nums font-medium"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Form / Confirmation Column */}
          <div className="lg:col-span-7">
            <div className="luxury-card p-6 sm:p-10">
              {submitted ? (
                <div className="space-y-6 animate-slide-rtl">
                  <div className="flex items-start gap-3.5 pb-4">
                    <CheckCircle2
                      className="w-6 h-6 text-[#1E7E4A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-[0.04em] text-[#111111]">
                        Appointment Ready to Share
                      </h3>
                      <p className="text-sm text-[#59554D] mt-1">
                        Thank you, {submitted.fullName}. Send your appointment directly to SAI
                        TATOO on WhatsApp ({STUDIO_INFO.phoneDisplay}) or share the summary.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D776D]">
                        Full Name
                      </dt>
                      <dd className="text-[#111111] mt-1 font-medium">{submitted.fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D776D]">
                        Phone Number
                      </dt>
                      <dd className="text-[#111111] mt-1 tabular-nums font-medium">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D776D]">
                        Email Address
                      </dt>
                      <dd className="text-[#111111] mt-1 break-all">{submitted.email}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D776D]">
                        Tattoo Service
                      </dt>
                      <dd className="text-[#9E7A38] mt-1 font-semibold">{submitted.service}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D776D]">
                        Preferred Date
                      </dt>
                      <dd className="text-[#111111] mt-1 tabular-nums font-medium">
                        {submitted.preferredDate}
                      </dd>
                    </div>
                    {submitted.referenceFileName && (
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D776D]">
                          Reference Image
                        </dt>
                        <dd className="text-[#111111] mt-1 truncate">
                          {submitted.referenceFileName}
                        </dd>
                      </div>
                    )}
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D776D]">
                        Tattoo Idea / Description
                      </dt>
                      <dd className="text-[#2B2824] mt-1 leading-relaxed">{submitted.idea}</dd>
                    </div>
                  </dl>

                  {referencePreviewUrl && (
                    <div className="flex items-center gap-4 pt-2">
                      <div className="gallery-frame-thumb w-16 h-16 shrink-0">
                        <img
                          src={referencePreviewUrl}
                          alt="Uploaded tattoo reference preview"
                          className="gallery-frame-thumb-inner w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-[#59554D]">
                        Attach this image directly inside your WhatsApp conversation after tapping
                        send.
                      </p>
                    </div>
                  )}

                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
                        buildWhatsAppMessage(submitted)
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp px-6 py-3.5 text-xs whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send to Studio on WhatsApp</span>
                    </a>

                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                        buildWhatsAppMessage(submitted)
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary px-5 py-3.5 text-xs whitespace-nowrap"
                    >
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Share via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="btn-secondary px-5 py-3.5 text-xs whitespace-nowrap"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copied ? 'Copied' : 'Copy Details'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex items-center gap-2 px-3 py-3 text-xs font-semibold tracking-[0.1em] uppercase text-[#59554D] hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit Enquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#4A4640] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Your full name"
                        autoComplete="name"
                        className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F2EE] text-[#111111] placeholder-[#8E897F] focus:ring-2 focus:ring-[#9E7A38]/40 focus:bg-white focus:outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs text-[#B33A26] font-medium">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#4A4640] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 63616 76235"
                        autoComplete="tel"
                        className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F2EE] text-[#111111] placeholder-[#8E897F] focus:ring-2 focus:ring-[#9E7A38]/40 focus:bg-white focus:outline-none transition-colors tabular-nums"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-[#B33A26] font-medium">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#4A4640] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F2EE] text-[#111111] placeholder-[#8E897F] focus:ring-2 focus:ring-[#9E7A38]/40 focus:bg-white focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-[#B33A26] font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#4A4640] mb-2"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => handleChange('preferredDate', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F2EE] text-[#111111] focus:ring-2 focus:ring-[#9E7A38]/40 focus:bg-white focus:outline-none transition-colors tabular-nums"
                      />
                      {errors.preferredDate && (
                        <p role="alert" className="mt-1.5 text-xs text-[#B33A26] font-medium">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#4A4640] mb-2"
                    >
                      Tattoo Service *
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F2EE] text-[#111111] focus:ring-2 focus:ring-[#9E7A38]/40 focus:bg-white focus:outline-none transition-colors"
                    >
                      {TATTOO_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-1.5 text-xs text-[#B33A26] font-medium">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-idea"
                      className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#4A4640] mb-2"
                    >
                      Tattoo Idea / Description *
                    </label>
                    <textarea
                      id="booking-idea"
                      rows={4}
                      value={form.idea}
                      onChange={(e) => handleChange('idea', e.target.value)}
                      placeholder="Describe your concept, approximate size, placement on the body, and preferred style..."
                      className="w-full px-4 py-3 rounded-xl text-sm bg-[#F4F2EE] text-[#111111] placeholder-[#8E897F] focus:ring-2 focus:ring-[#9E7A38]/40 focus:bg-white focus:outline-none transition-colors resize-y"
                    />
                    {errors.idea && (
                      <p role="alert" className="mt-1.5 text-xs text-[#B33A26] font-medium">
                        {errors.idea}
                      </p>
                    )}
                  </div>

                  {/* Optional Reference Image Upload */}
                  <div>
                    <span className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#4A4640] mb-2">
                      Reference Image (Optional)
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="booking-reference"
                    />

                    {referenceFile && referencePreviewUrl ? (
                      <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#F4F2EE]">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="gallery-frame-thumb w-12 h-12 shrink-0">
                            <img
                              src={referencePreviewUrl}
                              alt="Selected reference preview"
                              className="gallery-frame-thumb-inner w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#111111] truncate">
                              {referenceFile.name}
                            </p>
                            <p className="text-[11px] text-[#7D776D] tabular-nums">
                              {(referenceFile.size / 1024).toFixed(0)} KB
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={removeReferenceFile}
                          aria-label="Remove reference image"
                          className="p-2 text-[#59554D] hover:text-[#B33A26] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="booking-reference"
                        className="flex items-center justify-center gap-3 w-full px-4 py-4 rounded-xl bg-[#F4F2EE] hover:bg-[#EAE5DC] text-xs font-semibold tracking-[0.04em] text-[#4A4640] hover:text-[#111111] transition-colors cursor-pointer"
                      >
                        <ImagePlus className="w-4 h-4 text-[#9E7A38]" aria-hidden="true" />
                        <span>Upload a reference photo (JPG, PNG, WEBP)</span>
                      </label>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    <button
                      type="submit"
                      className="btn-primary w-full py-4 px-5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7A38] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    >
                      Request an Appointment
                    </button>

                    <a
                      href={liveDraftWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp w-full py-4 px-5 text-xs whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Share via WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
