import { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { CORE_SERVICES } from '../data/seawionData';

export default function InquiryModal({ isOpen, initialService = '', onClose }) {
  const dialogRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: initialService || 'Industrial Construction',
    location: '',
    message: '',
  });

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Light-dismiss fallback for browsers without native closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="inquiry-modal-title"
      className="m-auto w-[min(34rem,calc(100vw-2rem))] rounded-2xl border border-slate-200/80 bg-white p-0 text-slate-900 shadow-2xl"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white">
        {/* Top Accent Strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#083D19] via-[#009E38] to-[#F59E0B]" />

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#009E38]/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#083D19] uppercase">
                Project Consultation
              </span>
              <h1 id="inquiry-modal-title" className="mt-2.5 text-2xl font-bold text-slate-900">
                Request Engineering Quote
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Share your project scope and our civil engineering team will respond with a preliminary BOQ &amp; timeline.
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close quote modal"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {submitted ? (
            <div className="mt-6 rounded-2xl border border-[#009E38]/25 bg-[#009E38]/6 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#009E38] text-white">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">
                Inquiry Received
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Our structural &amp; estimation team will contact you shortly regarding your{' '}
                <span className="font-semibold text-[#083D19]">{formData.service}</span> project.
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#083D19] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#009E38]"
              >
                Back to Seawion
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoFocus
                    autocomplete="name"
                    placeholder="e.g. Rajesh Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="seawion-input mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#009E38] focus:bg-white focus:ring-2 focus:ring-[#009E38]/20"
                  />
                  <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please enter your full name.</span>
                  </p>
                </div>

                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                    Phone Number *
                  </label>
                  <input
                    id="inq-phone"
                    name="phone"
                    type="tel"
                    required
                    pattern="^[0-9+\-\s()]{7,18}$"
                    autocomplete="tel"
                    placeholder="+91 98XXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="seawion-input mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#009E38] focus:bg-white focus:ring-2 focus:ring-[#009E38]/20"
                  />
                  <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Enter a valid 7–15 digit contact number.</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-service" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                    Service Type *
                  </label>
                  <select
                    id="inq-service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="seawion-input mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#009E38] focus:bg-white focus:ring-2 focus:ring-[#009E38]/20"
                  >
                    {CORE_SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-location" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                    Project Location *
                  </label>
                  <input
                    id="inq-location"
                    name="location"
                    type="text"
                    required
                    minLength={2}
                    placeholder="City / Industrial Area"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="seawion-input mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#009E38] focus:bg-white focus:ring-2 focus:ring-[#009E38]/20"
                  />
                  <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please specify the project site location.</span>
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="inq-message" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                  Project Scope / Message
                </label>
                <textarea
                  id="inq-message"
                  name="message"
                  rows={3}
                  placeholder="Approx. built-up area, foundation load, or timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="seawion-input mt-1.5 w-full resize-none rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#009E38] focus:bg-white focus:ring-2 focus:ring-[#009E38]/20"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#009E38] px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#009E38]/25 transition-all hover:bg-[#F59E0B] hover:text-slate-950"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
