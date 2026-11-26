import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

interface ReportFormData {
  placeName: string;
  district: string;
  state: string;
  pollutionType: string;
  observed: string;
  cause: string;
  duration: string;
  description: string;
  links: string;
  consentPublishPhotos: boolean;
  remainAnonymous: boolean;
  alias: string;
}

const initialFormData: ReportFormData = {
  placeName: '',
  district: '',
  state: '',
  pollutionType: '',
  observed: '',
  cause: '',
  duration: '',
  description: '',
  links: '',
  consentPublishPhotos: false,
  remainAnonymous: true,
  alias: '',
};

const Report = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ReportFormData>(initialFormData);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referenceId] = useState(() => `MOB-REP-${Math.floor(1000 + Math.random() * 9000)}`);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const validFiles = files.filter((file) => {
        if (file.size > 10 * 1024 * 1024) {
          setFormError(`File ${file.name} exceeds the 10MB limit.`);
          return false;
        }
        const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
        if (!validTypes.includes(file.type)) {
          setFormError(`File ${file.name} is not a supported format (JPG, PNG, PDF only).`);
          return false;
        }
        return true;
      });
      setAttachedFiles(validFiles);
    }
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 5));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(6);
    }, 800);
  };

  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100 pb-20">
      <SEO title="Report an Environmental Hazard" description="Submit a polluted place to the Mobula review queue anonymously or with credit." />

      <header className="bg-zinc-950 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Report an Environmental Hazard</h1>
          <p className="text-zinc-400 text-lg">
            Submit data to the Mobula ledger. All submissions undergo maintainer verification before publication.
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {step < 6 && (
          <div className="mb-8 border-b border-zinc-300 dark:border-zinc-800 pb-4 flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
            {[1, 2, 3, 4, 5].map((num) => (
              <div key={num} className={`flex flex-col items-center gap-2 ${step >= num ? 'text-zinc-900 dark:text-white' : ''}`}>
                <div
                  className={`w-8 h-8 flex items-center justify-center border-2 ${
                    step === num
                      ? 'border-red-600 bg-red-600 text-white'
                      : step > num
                      ? 'border-zinc-900 dark:border-white bg-zinc-900 dark:bg-white text-white dark:text-zinc-900'
                      : 'border-zinc-300 dark:border-zinc-700'
                  }`}
                >
                  {step > num ? '✓' : num}
                </div>
                <span className="hidden sm:block">
                  {num === 1 ? 'Location' : num === 2 ? 'Details' : num === 3 ? 'Evidence' : num === 4 ? 'Privacy' : 'Review'}
                </span>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={step === 5 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
          <div aria-live="assertive" className="text-red-600 text-sm font-bold mb-4">
            {formError}
          </div>

          <div className="hidden" aria-hidden="true">
            <label htmlFor="bot_field">Do not fill this out</label>
            <input
              type="text"
              id="bot_field"
              name="bot_field"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {step === 1 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 md:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">1. Location Details</h2>
              <div>
                <label htmlFor="placeName" className="block text-sm font-bold mb-1">Place / Site Name *</label>
                <input required id="placeName" type="text" name="placeName" value={formData.placeName} onChange={handleInputChange} placeholder="e.g. Pallikaranai Marsh Southern Edge" className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="district" className="block text-sm font-bold mb-1">District *</label>
                  <input required id="district" type="text" name="district" value={formData.district} onChange={handleInputChange} className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950" />
                </div>
                <div>
                  <label htmlFor="state" className="block text-sm font-bold mb-1">State *</label>
                  <select required id="state" name="state" value={formData.state} onChange={handleInputChange} className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950">
                    <option value="">Select State...</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Assam">Assam</option>
                    <option value="Jharkhand">Jharkhand</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 md:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">2. What is happening?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="pollutionType" className="block text-sm font-bold mb-1">Type of Pollution *</label>
                  <select required id="pollutionType" name="pollutionType" value={formData.pollutionType} onChange={handleInputChange} className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950">
                    <option value="">Select Type...</option>
                    <option value="River">Water / River</option>
                    <option value="Air">Air / Smog</option>
                    <option value="Landfill">Illegal Landfill</option>
                    <option value="Industrial">Industrial Discharge</option>
                    <option value="Wetland">Wetland Degradation</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="duration" className="block text-sm font-bold mb-1">Duration *</label>
                  <select required id="duration" name="duration" value={formData.duration} onChange={handleInputChange} className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950">
                    <option value="">Select Duration...</option>
                    <option value="Recent (< 1 Year)">Just started / Recent</option>
                    <option value="1-5 Years">1-5 Years</option>
                    <option value="> 5 Years">&gt; 5 Years</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="observed" className="block text-sm font-bold mb-1">What did you observe? *</label>
                <input required id="observed" type="text" name="observed" value={formData.observed} onChange={handleInputChange} className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950" />
              </div>
              <div>
                <label htmlFor="cause" className="block text-sm font-bold mb-1">Possible Cause (Optional)</label>
                <input id="cause" type="text" name="cause" value={formData.cause} onChange={handleInputChange} className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950" />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-bold mb-1">Detailed Description *</label>
                <textarea required id="description" name="description" value={formData.description} onChange={handleInputChange} rows={4} className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950" />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 md:p-8 space-y-6">
              <h2 className="font-serif text-2xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">3. Evidence & Sources</h2>
              <div>
                <label className="block text-sm font-bold mb-2">Upload Photos / Documents</label>
                <div className="relative border-2 border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-8 text-center">
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <span className="text-sm font-bold block">Click to browse or drag and drop</span>
                  <span className="text-xs text-zinc-500 mt-1 block">JPG, PNG, PDF (Max 10MB each)</span>
                </div>
                {attachedFiles.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {attachedFiles.map((file, idx) => (
                      <div key={idx} className="text-xs font-mono bg-zinc-100 dark:bg-zinc-800 p-2 flex justify-between">
                        <span>{file.name}</span>
                        <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <label htmlFor="links" className="block text-sm font-bold mb-1">Useful Links</label>
                <input id="links" type="text" name="links" value={formData.links} onChange={handleInputChange} placeholder="https://..." className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950" />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 md:p-8 space-y-6">
              <h2 className="font-serif text-2xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">4. Privacy & Safety</h2>
              <div className="bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 p-5 text-sm text-amber-900 dark:text-amber-200 space-y-2">
                <p>• Only upload photos that you personally own or took.</p>
                <p>• Remove location metadata (EXIF data) before uploading if concerned about personal safety.</p>
                <p>• Reports are NOT automatically published — every submission enters a maintainer review queue.</p>
              </div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="consentPublishPhotos" checked={formData.consentPublishPhotos} onChange={handleInputChange} className="mt-1" />
                <span className="text-sm font-bold">I consent to my photos being published on Mobula.</span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="remainAnonymous" checked={formData.remainAnonymous} onChange={handleInputChange} className="mt-1" />
                <span className="text-sm font-bold">I wish to remain completely anonymous.</span>
              </label>
              {!formData.remainAnonymous && (
                <div>
                  <label htmlFor="alias" className="block text-sm font-bold mb-1">Contributor Alias (Optional)</label>
                  <input id="alias" type="text" name="alias" value={formData.alias} onChange={handleInputChange} className="w-full border border-zinc-300 dark:border-zinc-700 p-3 bg-[#FAF9F6] dark:bg-zinc-950" />
                </div>
              )}
            </div>
          )}

          {step === 5 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 md:p-8 space-y-6">
              <h2 className="font-serif text-2xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">5. Review Submission</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div><span className="text-zinc-500 block">Location</span><strong>{formData.placeName}</strong> ({formData.district}, {formData.state})</div>
                <div><span className="text-zinc-500 block">Pollution Type</span><strong>{formData.pollutionType}</strong></div>
                <div className="sm:col-span-2"><span className="text-zinc-500 block">Observation</span>{formData.observed}</div>
                <div className="sm:col-span-2"><span className="text-zinc-500 block">Description</span>{formData.description}</div>
              </div>
              <div className="bg-zinc-900 text-zinc-300 p-4 text-sm">
                <strong className="text-white block mb-1">Pending Review Notice</strong>
                This report will enter a pending review queue for investigation by a Mobula maintainer.
              </div>
            </div>
          )}

          {step < 6 && (
            <div className="mt-8 flex justify-between items-center">
              {step > 1 ? (
                <button type="button" onClick={prevStep} className="text-sm font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
                  &larr; Back
                </button>
              ) : (
                <div />
              )}
              {step < 5 ? (
                <button type="submit" className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-bold uppercase tracking-widest px-8 py-4">
                  Next Step &rarr;
                </button>
              ) : (
                <button type="submit" disabled={isSubmitting} className="bg-red-600 hover:bg-red-700 text-white text-sm font-bold uppercase tracking-widest px-8 py-4">
                  {isSubmitting ? 'Processing...' : 'Submit to Ledger'}
                </button>
              )}
            </div>
          )}
        </form>

        {step === 6 && (
          <div className="bg-white dark:bg-zinc-900 border border-emerald-500 p-8 text-center">
            <h2 className="font-serif text-3xl font-bold mb-4">Report Submitted Successfully</h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-lg mx-auto">
              Your report is now in a <strong>pending review</strong> state and will be investigated by a Mobula maintainer.
            </p>
            <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-4 inline-block mb-8">
              <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">Reference Number</div>
              <div className="font-mono text-2xl font-bold">{referenceId}</div>
            </div>
            <div>
              <Link to="/" className="text-sm font-bold uppercase tracking-widest text-red-600 hover:underline">
                &larr; Return to Home
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Report;
