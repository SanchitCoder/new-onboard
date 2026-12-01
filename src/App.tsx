import { useState, useEffect } from 'react';
import {
  TrendingUp,
  Rocket,
  FileImage,
  Palette,
  MessageSquare,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Copy,
  Printer,
  Mail,
  RotateCw,
  Pencil,
  Trash2,
  Plus,
  X,
  AlertCircle,
  Cpu
} from 'lucide-react';

const WEBHOOK_URL = 'https://venomsai.app.n8n.cloud/webhook-test/d796cf99-7a34-4d10-b2cd-82fbdc589600';

interface FormData {
  // Section 0: Current State & Future Vision
  currentBusiness: string;
  currentRevenue: string;
  workingWell: string;
  notWorking: string;
  currentFunnels: string;
  marketingChannels: string[];
  hasPaidAds: string;
  paidAdsResults: string;
  successIn12Months: string;
  targetMonthlyRevenue: string;
  longTermBusiness: string[];
  deliveryInvolvement: string;
  knownFor: string;
  funnelSuccessUnlocks: string[];
  constraints: string;
  successDefinition: string;
  // Section 1: Business & Funnel Overview
  brandName: string;
  website: string;
  primaryFunnelGoal: string[];
  funnelType: string[];
  funnelPricing: string;
  ticketPrice: string;
  backendUpsell: string;
  funnelRevenueTarget: string;
  // Section 2: Design & Brand Assets
  mentorImages: string;
  lifestyleImages: string;
  crowdImages: string;
  testimonials: string;
  successVideos: string;
  brollVideos: string;
  awardsImages: string;
  mediaImages: string;
  logoFiles: string;
  brandGuidelines: string;
  webinarSlides: string;
  bonusMockups: string;
  oldAdsPages: string;
  // Section 3: Design Preferences
  preferredColors: string;
  preferredFonts: string;
  colorsToAvoid: string;
  competitorLinks: string;
  socialHandles: string;
  designInstructions: string;
  // Section 4: Copy, Offer & Messaging
  webinarTitle: string;
  masterclassName: string;
  recordingLink: string;
  pitchDeckLink: string;
  targetAudience: string;
  topProblems: string[];
  recurringProblems: string[];
  stoppingFactors: string[];
  transformationA: string;
  transformationB: string;
  transformationC: string;
  transformationFinal: string;
  successOutcome: string[];
  prospectOutcome: string;
  mainOffer: string;
  topBenefits: string[];
  reasonsToAttend: string[];
  bonuses: string;
  credibilityNumbers: string;
  previousResults: string;
  credibilityStatement: string;
  personalStory: string;
  teachingMethod: string;
  whatTheyLearn: string;
  framework: string;
  workshopTopics: string;
  adIdeas: string;
  // Section 5: Additional Info
  speakerName: string;
  speakerDesignation: string;
  credentialsLogos: string;
  funnelTypeFinal: string;
  funnelPricingFinal: string;
}

const initialFormData: FormData = {
  currentBusiness: '',
  currentRevenue: '',
  workingWell: '',
  notWorking: '',
  currentFunnels: '',
  marketingChannels: [],
  hasPaidAds: '',
  paidAdsResults: '',
  successIn12Months: '',
  targetMonthlyRevenue: '',
  longTermBusiness: [],
  deliveryInvolvement: '',
  knownFor: '',
  funnelSuccessUnlocks: [],
  constraints: '',
  successDefinition: '',
  brandName: '',
  website: '',
  primaryFunnelGoal: [],
  funnelType: [],
  funnelPricing: '',
  ticketPrice: '',
  backendUpsell: '',
  funnelRevenueTarget: '',
  mentorImages: '',
  lifestyleImages: '',
  crowdImages: '',
  testimonials: '',
  successVideos: '',
  brollVideos: '',
  awardsImages: '',
  mediaImages: '',
  logoFiles: '',
  brandGuidelines: '',
  webinarSlides: '',
  bonusMockups: '',
  oldAdsPages: '',
  preferredColors: '',
  preferredFonts: '',
  colorsToAvoid: '',
  competitorLinks: '',
  socialHandles: '',
  designInstructions: '',
  webinarTitle: '',
  masterclassName: '',
  recordingLink: '',
  pitchDeckLink: '',
  targetAudience: '',
  topProblems: ['', '', '', '', ''],
  recurringProblems: ['', '', '', '', '', '', '', ''],
  stoppingFactors: ['', '', '', '', ''],
  transformationA: '',
  transformationB: '',
  transformationC: '',
  transformationFinal: '',
  successOutcome: [],
  prospectOutcome: '',
  mainOffer: '',
  topBenefits: ['', '', ''],
  reasonsToAttend: ['', '', ''],
  bonuses: '',
  credibilityNumbers: '',
  previousResults: '',
  credibilityStatement: '',
  personalStory: '',
  teachingMethod: '',
  whatTheyLearn: '',
  framework: '',
  workshopTopics: '',
  adIdeas: '',
  speakerName: '',
  speakerDesignation: '',
  credentialsLogos: '',
  funnelTypeFinal: '',
  funnelPricingFinal: ''
};

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [webhookStatus, setWebhookStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [briefId, setBriefId] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showNewBriefConfirm, setShowNewBriefConfirm] = useState(false);

  const totalSteps = 6;
  const stepIcons = [TrendingUp, Rocket, FileImage, Palette, MessageSquare, CheckCircle2];
  const stepLabels = ['Vision', 'Business', 'Assets', 'Design', 'Messaging', 'Review'];

  useEffect(() => {
    setBriefId(`EWA-OB-${Math.floor(100000 + Math.random() * 900000)}`);
  }, []);

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const toggleArray = (field: string, value: string) => {
    const arr: string[] = (formData as any)[field];
    const updated = arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value];
    updateFormData(field, updated);
  };

  const updateListItem = (field: string, index: number, value: string) => {
    const arr = [...(formData as any)[field]];
    arr[index] = value;
    updateFormData(field, arr);
  };

  const addListItem = (field: string, max: number) => {
    const arr = (formData as any)[field];
    if (arr.length < max) updateFormData(field, [...arr, '']);
  };

  const removeListItem = (field: string, index: number) => {
    const arr = [...(formData as any)[field]];
    arr.splice(index, 1);
    updateFormData(field, arr);
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.currentBusiness.trim()) newErrors.currentBusiness = 'Please describe your current business';
      if (!formData.successIn12Months.trim()) newErrors.successIn12Months = 'Please describe your 12-month success vision';
    }
    if (step === 2) {
      if (!formData.brandName.trim()) newErrors.brandName = 'Brand / business name is required';
    }
    if (step === 5) {
      if (!formData.targetAudience.trim()) newErrors.targetAudience = 'Please describe your target audience';
      if (!formData.mainOffer.trim()) newErrors.mainOffer = 'Please describe the main offer';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sendToWebhook = async () => {
    setWebhookStatus('sending');
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ briefId, timestamp: new Date().toISOString(), ...formData })
      });
      setWebhookStatus(res.ok ? 'success' : 'error');
    } catch {
      setWebhookStatus('error');
    }
  };

  useEffect(() => {
    if (currentStep !== 6) return;
    const timer = setTimeout(() => sendToWebhook(), 1500);
    return () => clearTimeout(timer);
  }, [
    currentStep,
    formData.speakerName,
    formData.speakerDesignation,
    formData.credentialsLogos,
    formData.funnelTypeFinal,
    formData.funnelPricingFinal
  ]);

  const calculateProgress = (): number => {
    const stepFields: (keyof FormData)[][] = [
      ['currentBusiness', 'successIn12Months'],
      ['brandName'],
      ['logoFiles', 'mentorImages'],
      ['preferredColors'],
      ['targetAudience', 'mainOffer'],
      []
    ];
    let total = 0, filled = 0;
    stepFields.forEach((fields, i) => {
      if (i < currentStep) {
        total += fields.length || 1;
        fields.forEach(f => {
          const v = formData[f];
          if (Array.isArray(v) ? v.some(x => x) : v) filled++;
        });
      }
    });
    return total > 0 ? Math.round((filled / total) * 100) : 0;
  };

  const calculateScore = (): number => {
    let s = 0;
    if (formData.currentBusiness) s += 5;
    if (formData.currentRevenue) s += 3;
    if (formData.workingWell) s += 3;
    if (formData.notWorking) s += 3;
    if (formData.marketingChannels.length) s += 3;
    if (formData.successIn12Months) s += 6;
    if (formData.longTermBusiness.length) s += 4;
    if (formData.brandName) s += 5;
    if (formData.website) s += 3;
    if (formData.primaryFunnelGoal.length) s += 4;
    if (formData.funnelType.length) s += 4;
    if (formData.mentorImages) s += 3;
    if (formData.logoFiles) s += 3;
    if (formData.testimonials) s += 3;
    if (formData.preferredColors) s += 2;
    if (formData.targetAudience) s += 8;
    if (formData.topProblems.filter(p => p).length >= 3) s += 5;
    if (formData.transformationA && formData.transformationFinal) s += 5;
    if (formData.mainOffer) s += 8;
    if (formData.topBenefits.filter(b => b).length >= 2) s += 4;
    if (formData.personalStory) s += 5;
    if (formData.teachingMethod) s += 5;
    if (formData.speakerName) s += 4;
    if (formData.credibilityNumbers) s += 3;
    return Math.min(s, 100);
  };

  const generateBriefText = (): string => {
    const fd = formData;
    return `EXPONENTIAL WORLD AI — CLIENT ONBOARDING QUESTIONNAIRE
For Coaches, Creators & Knowledge Businesses
Generated: ${new Date().toLocaleString()}
Brief ID: ${briefId}

════════════════════════════════════════
SECTION 0: CURRENT STATE & FUTURE VISION
════════════════════════════════════════
Current Business: ${fd.currentBusiness}
Current Monthly Revenue: ${fd.currentRevenue || 'Not specified'}
What's Working Well: ${fd.workingWell || 'Not specified'}
What's Not Working: ${fd.notWorking || 'Not specified'}
Current Funnels/Offers: ${fd.currentFunnels || 'None'}
Marketing Channels: ${fd.marketingChannels.join(', ') || 'Not specified'}
Paid Ads Experience: ${fd.hasPaidAds || 'Not specified'}
${fd.paidAdsResults ? `Paid Ads Results: ${fd.paidAdsResults}` : ''}

FUTURE VISION
Success in 12 Months: ${fd.successIn12Months}
Target Monthly Revenue: ${fd.targetMonthlyRevenue || 'Not specified'}
Long-term Business Type: ${fd.longTermBusiness.join(', ') || 'Not specified'}
Delivery Involvement: ${fd.deliveryInvolvement || 'Not specified'}
Known For: ${fd.knownFor || 'Not specified'}
Funnel Success Unlocks: ${fd.funnelSuccessUnlocks.join(', ') || 'Not specified'}
Constraints: ${fd.constraints || 'None'}
Success Definition: ${fd.successDefinition || 'Not specified'}

════════════════════════════════════════
SECTION 1: BUSINESS & FUNNEL OVERVIEW
════════════════════════════════════════
Brand / Business Name: ${fd.brandName}
Website: ${fd.website || 'Not provided'}
Primary Funnel Goal: ${fd.primaryFunnelGoal.join(', ') || 'Not specified'}
Funnel Type: ${fd.funnelType.join(', ') || 'Not specified'}
Free or Paid: ${fd.funnelPricing || 'Not specified'}
Ticket Price: ${fd.ticketPrice || 'N/A'}
Backend / Upsell Offer: ${fd.backendUpsell || 'None'}
Monthly Revenue Target from Funnel: ${fd.funnelRevenueTarget || 'Not specified'}

════════════════════════════════════════
SECTION 2: DESIGN & BRAND ASSETS
════════════════════════════════════════
High-quality Mentor Images: ${fd.mentorImages || 'Not provided'}
Raw / Lifestyle Images: ${fd.lifestyleImages || 'Not provided'}
Crowd / Stage Images: ${fd.crowdImages || 'Not provided'}
Testimonials: ${fd.testimonials || 'Not provided'}
Success Story Videos: ${fd.successVideos || 'Not provided'}
B-Roll / Montage Videos: ${fd.brollVideos || 'Not provided'}
Awards / Recognition Images: ${fd.awardsImages || 'Not provided'}
Media / Featured-in Images: ${fd.mediaImages || 'Not provided'}
Logo Files: ${fd.logoFiles || 'Not provided'}
Brand Guidelines: ${fd.brandGuidelines || 'Not provided'}
Webinar / Workshop Slides: ${fd.webinarSlides || 'Not provided'}
Bonus Mockups: ${fd.bonusMockups || 'Not provided'}
Old Ads & Landing Pages: ${fd.oldAdsPages || 'Not provided'}

════════════════════════════════════════
SECTION 3: DESIGN PREFERENCES
════════════════════════════════════════
Preferred Colors: ${fd.preferredColors || 'Not specified'}
Preferred Fonts: ${fd.preferredFonts || 'Not specified'}
Colors / Fonts to Avoid: ${fd.colorsToAvoid || 'None'}
Competitor Ads / Pages: ${fd.competitorLinks || 'Not provided'}
Social Media Handles: ${fd.socialHandles || 'Not provided'}
Design Instructions: ${fd.designInstructions || 'None'}

════════════════════════════════════════
SECTION 4: COPY, OFFER & MESSAGING
════════════════════════════════════════
Webinar / Workshop Title: ${fd.webinarTitle || 'Not specified'}
Final Masterclass Name: ${fd.masterclassName || 'Not decided'}
Recording Link: ${fd.recordingLink || 'Not provided'}
Pitch Deck Link: ${fd.pitchDeckLink || 'Not provided'}

TARGET AUDIENCE
${fd.targetAudience}

Top 5 Biggest Problems:
${fd.topProblems.filter(p => p).map((p, i) => `${i + 1}. ${p}`).join('\n') || 'Not specified'}

Recurring Problems (8–10):
${fd.recurringProblems.filter(p => p).map((p, i) => `${i + 1}. ${p}`).join('\n') || 'Not specified'}

5 Things Stopping Them:
${fd.stoppingFactors.filter(f => f).map((f, i) => `${i + 1}. ${f}`).join('\n') || 'Not specified'}

TRANSFORMATION JOURNEY
Point A (Pain): ${fd.transformationA || 'Not specified'}
Point B: ${fd.transformationB || 'Not specified'}
Point C: ${fd.transformationC || 'Not specified'}
Final Transformation: ${fd.transformationFinal || 'Not specified'}

Success Outcome: ${fd.successOutcome.join(', ') || 'Not specified'}
Prospect Outcome: ${fd.prospectOutcome || 'Not specified'}

OFFER & VALUE
Main Offer: ${fd.mainOffer}
Top Benefits:
${fd.topBenefits.filter(b => b).map((b, i) => `${i + 1}. ${b}`).join('\n') || 'Not specified'}
Reasons to Attend NOW:
${fd.reasonsToAttend.filter(r => r).map((r, i) => `${i + 1}. ${r}`).join('\n') || 'Not specified'}
Bonuses: ${fd.bonuses || 'None'}

PROOF & CREDIBILITY
Credibility Numbers: ${fd.credibilityNumbers || 'Not specified'}
Previous Batch Results: ${fd.previousResults || 'Not specified'}
Credibility Statement: ${fd.credibilityStatement || 'Not specified'}
Personal Story: ${fd.personalStory || 'Not specified'}

TEACHING METHOD
How You Help: ${fd.teachingMethod || 'Not specified'}
What They'll Learn: ${fd.whatTheyLearn || 'Not specified'}
Framework / System: ${fd.framework || 'Not specified'}
Workshop Topics: ${fd.workshopTopics || 'Not specified'}
Ad Ideas: ${fd.adIdeas || 'None'}

════════════════════════════════════════
SECTION 5: ADDITIONAL INFORMATION
════════════════════════════════════════
Speaker Name: ${fd.speakerName || 'Not specified'}
Speaker Designation: ${fd.speakerDesignation || 'Not specified'}
Logos / Credentials: ${fd.credentialsLogos || 'Not provided'}
Funnel Type (Final): ${fd.funnelTypeFinal || 'Not confirmed'}
Free or Paid (Final): ${fd.funnelPricingFinal || 'Not confirmed'}

════════════════════════════════════════
Generated by Exponential World AI
Performance Engineered. Not Hoped.`;
  };

  const copyBrief = () => {
    navigator.clipboard.writeText(generateBriefText());
    alert('Brief copied to clipboard!');
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setCurrentStep(1);
    setErrors({});
    setWebhookStatus('idle');
    setShowResetConfirm(false);
    setShowNewBriefConfirm(false);
    setBriefId(`EWA-OB-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const progress = calculateProgress();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-sky-600 rounded-xl flex items-center justify-center shadow-md">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  <span className="text-slate-900">Exponential World</span>{' '}
                  <span className="bg-gradient-to-r from-sky-500 to-sky-700 bg-clip-text text-transparent">AI</span>
                </div>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">Client Onboarding Questionnaire</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center bg-sky-500 text-white text-sm font-semibold px-4 py-2 rounded-full">
                Step {currentStep} of {totalSteps}
              </span>
              {currentStep < 6 && (
                <button onClick={() => setShowResetConfirm(true)} className="text-sm text-slate-400 hover:text-slate-600 transition-colors font-medium">
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tagline strip */}
        <div className="bg-sky-50 border-t border-sky-100 py-1.5">
          <p className="text-center text-xs text-sky-800 font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
            For Coaches, Creators & Knowledge Businesses — Performance Engineered. Not Hoped.
          </p>
        </div>

        {/* Progress bar */}
        <div className="bg-white border-t border-slate-100 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="relative h-1.5 bg-slate-100 rounded-full overflow-hidden my-2">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-sky-400 to-sky-600 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
            <div className="flex items-center justify-between pb-2">
              {stepLabels.map((label, i) => {
                const Icon = stepIcons[i];
                const n = i + 1;
                const active = n === currentStep;
                const done = n < currentStep;
                return (
                  <div key={n} className="flex flex-col items-center gap-0.5 flex-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${done ? 'bg-green-500 text-white' : active ? 'bg-sky-500 text-white ring-4 ring-sky-100' : 'bg-slate-200 text-slate-400'}`}>
                      {done ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-3.5 h-3.5" />}
                    </div>
                    <span className={`text-xs font-semibold hidden sm:block ${active ? 'text-sky-600' : done ? 'text-green-600' : 'text-slate-400'}`}>{label}</span>
                  </div>
                );
              })}
            </div>
            <div className="text-right pb-1">
              <span className="text-xs font-semibold text-sky-600">{progress}% Complete</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-52 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {currentStep === 1 && <Step1 formData={formData} updateFormData={updateFormData} toggleArray={toggleArray} errors={errors} onNext={nextStep} />}
          {currentStep === 2 && <Step2 formData={formData} updateFormData={updateFormData} toggleArray={toggleArray} errors={errors} onNext={nextStep} onPrev={prevStep} />}
          {currentStep === 3 && <Step3 formData={formData} updateFormData={updateFormData} errors={errors} onNext={nextStep} onPrev={prevStep} />}
          {currentStep === 4 && <Step4 formData={formData} updateFormData={updateFormData} errors={errors} onNext={nextStep} onPrev={prevStep} />}
          {currentStep === 5 && (
            <Step5
              formData={formData}
              updateFormData={updateFormData}
              toggleArray={toggleArray}
              updateListItem={updateListItem}
              addListItem={addListItem}
              removeListItem={removeListItem}
              errors={errors}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}
          {currentStep === 6 && (
            <Step6
              formData={formData}
              updateFormData={updateFormData}
              briefId={briefId}
              webhookStatus={webhookStatus}
              onResend={sendToWebhook}
              onEdit={() => setCurrentStep(1)}
              onNewBrief={() => setShowNewBriefConfirm(true)}
              onCopy={copyBrief}
              score={calculateScore()}
              generateBriefText={generateBriefText}
            />
          )}
        </div>
      </main>

      {showResetConfirm && (
        <ConfirmModal
          title="Reset Questionnaire?"
          message="All entered data will be cleared. This action cannot be undone."
          onConfirm={resetForm}
          onCancel={() => setShowResetConfirm(false)}
        />
      )}
      {showNewBriefConfirm && (
        <ConfirmModal
          title="Start New Questionnaire?"
          message="Current data will be cleared. Are you sure?"
          onConfirm={resetForm}
          onCancel={() => setShowNewBriefConfirm(false)}
        />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// STEP 1: CURRENT STATE & FUTURE VISION
// ─────────────────────────────────────────────
function Step1({ formData, updateFormData, toggleArray, errors, onNext }: any) {
  const marketingOptions = ['Meta Ads', 'YouTube', 'WhatsApp', 'Organic / Content', 'Referrals', 'Affiliates', 'Email Marketing', 'Instagram', 'LinkedIn', 'Other'];
  const businessTypeOptions = ['High-Ticket Coaching', 'Scalable Courses', 'Live Events', 'Community / Membership', 'Evergreen Funnel', 'Hybrid'];
  const unlockOptions = ['Time Freedom', 'Financial Stability', 'Scale', 'Confidence', 'Legacy', 'Security', 'Team Expansion', 'Work-Life Balance'];

  return (
    <div className="form-card animate-fadeIn">
      <StepHeader
        icon={<TrendingUp className="w-6 h-6 text-sky-600" />}
        section="Section 0"
        title="Current State & Future Vision"
        subtitle="Strategic alignment — where you are today and where you're headed"
      />

      {/* Intro Banner */}
      <div className="bg-sky-50 border border-sky-200 rounded-xl p-5 mb-8">
        <h3 className="font-bold text-sky-900 text-sm mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>PLEASE READ CAREFULLY</h3>
        <p className="text-sky-800 text-sm leading-relaxed">
          This questionnaire helps us clearly understand your business today, where you want to go, and what assets, offers, and systems already exist. Your responses will be used to prepare your onboarding strategy call which will focus on decisions and direction.
        </p>
        <p className="text-sky-700 text-xs mt-2 font-medium">Share all files via Google Drive links with full access.</p>
      </div>

      <div className="space-y-8">
        <SectionDivider title="CURRENT STATE — WHERE YOU ARE TODAY" />

        <FormField label="Briefly describe what you are currently doing in your business *" hint="Offers, funnels, sales process, delivery model">
          <textarea
            className={`form-input ${errors.currentBusiness ? 'border-red-400' : ''}`}
            rows={4}
            placeholder="e.g. Personal meetings and consultations on phone, offering astrology guidance sessions..."
            value={formData.currentBusiness}
            onChange={e => updateFormData('currentBusiness', e.target.value)}
          />
          {errors.currentBusiness && <ErrorMsg>{errors.currentBusiness}</ErrorMsg>}
        </FormField>

        <FormField label="What is your current monthly revenue range?">
          <select className="form-input" value={formData.currentRevenue} onChange={e => updateFormData('currentRevenue', e.target.value)}>
            <option value="">Select a range</option>
            {['₹0 – ₹25,000', '₹25,000 – ₹1L', '₹1L – ₹3L', '₹3L – ₹5L', '₹5L – ₹10L', '₹10L+', 'Prefer not to say'].map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </FormField>

        <FormField label="What is currently working well in your business?">
          <textarea
            className="form-input"
            rows={3}
            placeholder="e.g. My in-depth knowledge and accuracy of predictions..."
            value={formData.workingWell}
            onChange={e => updateFormData('workingWell', e.target.value)}
          />
        </FormField>

        <FormField label="What is not working or feels broken right now?" hint="Leads, conversions, consistency, team, delivery, messaging, confidence, etc.">
          <textarea
            className="form-input"
            rows={3}
            placeholder="e.g. Lead generation, digital presence, inconsistent revenue..."
            value={formData.notWorking}
            onChange={e => updateFormData('notWorking', e.target.value)}
          />
        </FormField>

        <FormField label="What funnels or offers are currently live?" hint="Format, pricing, volume">
          <textarea
            className="form-input"
            rows={2}
            placeholder="e.g. No live funnels currently / 1:1 consultations at ₹X per session..."
            value={formData.currentFunnels}
            onChange={e => updateFormData('currentFunnels', e.target.value)}
          />
        </FormField>

        <FormField label="What marketing channels are you currently using?">
          <TogglePills options={marketingOptions} selected={formData.marketingChannels} onToggle={v => toggleArray('marketingChannels', v)} />
        </FormField>

        <FormField label="Have you run paid ads before?">
          <div className="flex gap-3">
            {['Yes', 'No'].map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => updateFormData('hasPaidAds', opt)}
                className={`flex-1 py-3 rounded-xl border-2 font-semibold transition-all ${formData.hasPaidAds === opt ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-200 text-slate-600 hover:border-sky-300'}`}
              >
                {opt}
              </button>
            ))}
          </div>
          {formData.hasPaidAds === 'Yes' && (
            <textarea
              className="form-input mt-3"
              rows={2}
              placeholder="Briefly share results and key learnings..."
              value={formData.paidAdsResults}
              onChange={e => updateFormData('paidAdsResults', e.target.value)}
            />
          )}
        </FormField>

        <SectionDivider title="FUTURE STATE — WHERE YOU WANT TO GO" />

        <FormField label="Twelve months from now, what does success look like for you? *" hint="Revenue, authority, lifestyle, workload, impact">
          <textarea
            className={`form-input ${errors.successIn12Months ? 'border-red-400' : ''}`}
            rows={4}
            placeholder="e.g. Generating ₹10L+ per month, running sold-out workshops, recognized as a leading authority..."
            value={formData.successIn12Months}
            onChange={e => updateFormData('successIn12Months', e.target.value)}
          />
          {errors.successIn12Months && <ErrorMsg>{errors.successIn12Months}</ErrorMsg>}
        </FormField>

        <FormField label="What monthly revenue number do you ultimately want to reach?">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. ₹10L / month"
            value={formData.targetMonthlyRevenue}
            onChange={e => updateFormData('targetMonthlyRevenue', e.target.value)}
          />
        </FormField>

        <FormField label="What kind of business do you want to build long-term?" hint="Select all that apply">
          <TogglePills options={businessTypeOptions} selected={formData.longTermBusiness} onToggle={v => toggleArray('longTermBusiness', v)} />
        </FormField>

        <FormField label="How involved do you want to be in delivery personally?">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { value: 'Fully Hands-On', desc: 'I deliver everything personally' },
              { value: 'Partially Delegated', desc: 'Mix of personal and team delivery' },
              { value: 'Mostly Delegated', desc: 'Team handles most delivery' }
            ].map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateFormData('deliveryInvolvement', opt.value)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${formData.deliveryInvolvement === opt.value ? 'border-sky-500 bg-sky-50' : 'border-slate-200 hover:border-sky-300'}`}
              >
                <div className="font-semibold text-slate-900 text-sm">{opt.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
              </button>
            ))}
          </div>
        </FormField>

        <FormField label="What do you want to be known for in your industry?" hint="Positioning, expertise, identity">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. The most trusted Vedic astrology coach for career clarity..."
            value={formData.knownFor}
            onChange={e => updateFormData('knownFor', e.target.value)}
          />
        </FormField>

        <FormField label="If this funnel works perfectly, what does it unlock for you personally?">
          <TogglePills options={unlockOptions} selected={formData.funnelSuccessUnlocks} onToggle={v => toggleArray('funnelSuccessUnlocks', v)} />
        </FormField>

        <SectionDivider title="CONSTRAINTS & EXPECTATIONS" />

        <FormField label="Are there any constraints we should be aware of?" hint="Budget, time, team capacity, compliance, platform limitations">
          <textarea
            className="form-input"
            rows={2}
            placeholder="e.g. No constraints / Limited budget of ₹X / Compliance restrictions..."
            value={formData.constraints}
            onChange={e => updateFormData('constraints', e.target.value)}
          />
        </FormField>

        <FormField label="What would make this engagement a clear success for you?">
          <textarea
            className="form-input"
            rows={2}
            placeholder="e.g. Clear success is determined from revenue generation..."
            value={formData.successDefinition}
            onChange={e => updateFormData('successDefinition', e.target.value)}
          />
        </FormField>
      </div>

      <div className="flex justify-end mt-8">
        <button onClick={onNext} className="btn-primary">
          Next: Business Overview <ChevronRight className="w-4 h-4 ml-2 inline" />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// STEP 2: BUSINESS & FUNNEL OVERVIEW
// ─────────────────────────────────────────────
function Step2({ formData, updateFormData, toggleArray, errors, onNext, onPrev }: any) {
  const goalOptions = ['Lead Generation', 'Paid Workshop', 'High-Ticket Sales', 'Evergreen', 'Community Building', 'Brand Authority'];
  const funnelTypeOptions = ['Free Webinar', 'Paid Workshop', '3-Day Event', 'VSL (Video Sales Letter)', 'Challenge', 'Lead Magnet', 'Hybrid'];

  return (
    <div className="form-card animate-fadeIn">
      <StepHeader
        icon={<Rocket className="w-6 h-6 text-sky-600" />}
        section="Section 1"
        title="Business & Funnel Overview"
        subtitle="Define your brand identity and funnel architecture"
      />

      <div className="space-y-6 mt-8">
        <FormField label="Brand / Business Name *">
          <input
            type="text"
            className={`form-input ${errors.brandName ? 'border-red-400' : ''}`}
            placeholder="e.g. Sadhguru Anand Astrology"
            value={formData.brandName}
            onChange={e => updateFormData('brandName', e.target.value)}
          />
          {errors.brandName && <ErrorMsg>{errors.brandName}</ErrorMsg>}
        </FormField>

        <FormField label="Website (if any)">
          <input
            type="url"
            className="form-input"
            placeholder="https://sadhguruanand.com"
            value={formData.website}
            onChange={e => updateFormData('website', e.target.value)}
          />
        </FormField>

        <FormField label="Primary goal from this funnel" hint="Select all that apply">
          <TogglePills options={goalOptions} selected={formData.primaryFunnelGoal} onToggle={v => toggleArray('primaryFunnelGoal', v)} />
        </FormField>

        <FormField label="Type of funnel you want to build" hint="Select all that apply">
          <TogglePills options={funnelTypeOptions} selected={formData.funnelType} onToggle={v => toggleArray('funnelType', v)} />
        </FormField>

        <FormField label="Is this funnel Free or Paid?">
          <div className="flex gap-3">
            {['Free', 'Paid', 'Both (Free + Paid backend)'].map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => updateFormData('funnelPricing', opt)}
                className={`flex-1 py-3 rounded-xl border-2 font-semibold text-sm transition-all ${formData.funnelPricing === opt ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-200 text-slate-600 hover:border-sky-300'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </FormField>

        {(formData.funnelPricing === 'Paid' || formData.funnelPricing === 'Both (Free + Paid backend)') && (
          <FormField label="Ticket price (if paid)">
            <input
              type="text"
              className="form-input"
              placeholder="e.g. ₹999 / ₹2,999 / ₹15,000"
              value={formData.ticketPrice}
              onChange={e => updateFormData('ticketPrice', e.target.value)}
            />
          </FormField>
        )}

        <FormField label="Backend / Upsell offer (if any)">
          <textarea
            className="form-input"
            rows={3}
            placeholder="e.g. 3-month high-ticket mentorship at ₹1,50,000 / Annual mastermind at ₹X..."
            value={formData.backendUpsell}
            onChange={e => updateFormData('backendUpsell', e.target.value)}
          />
        </FormField>

        <FormField label="Ideal monthly revenue target from this funnel">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. ₹5L / month"
            value={formData.funnelRevenueTarget}
            onChange={e => updateFormData('funnelRevenueTarget', e.target.value)}
          />
        </FormField>
      </div>

      <NavButtons onPrev={onPrev} onNext={onNext} nextLabel="Next: Brand Assets" />
    </div>
  );
}

// ─────────────────────────────────────────────
// STEP 3: DESIGN & BRAND ASSETS
// ─────────────────────────────────────────────
function Step3({ formData, updateFormData, errors, onNext, onPrev }: any) {
  const visualFields = [
    { key: 'mentorImages', label: 'High-quality mentor images (professional)', hint: 'Clear, well-lit professional photos of the mentor' },
    { key: 'lifestyleImages', label: 'Raw / lifestyle images', hint: 'Behind-the-scenes, casual, day-in-the-life' },
    { key: 'crowdImages', label: 'Images of mentor addressing a crowd', hint: 'Stage presence, workshops, events' },
    { key: 'testimonials', label: 'Testimonials (screenshots or videos)', hint: 'Student wins, reviews, WhatsApp messages' },
    { key: 'successVideos', label: 'Success story videos', hint: 'Student wins, sales recordings, award clips' },
    { key: 'brollVideos', label: 'Montage / B-roll videos for ads', hint: 'Usable in ads and landing page videos' },
    { key: 'awardsImages', label: 'Awards / recognitions images', hint: 'Trophies, certificates, accolades' },
    { key: 'mediaImages', label: 'Featured-in media or article images', hint: 'Press features, podcasts, interviews' },
  ];

  const brandFields = [
    { key: 'logoFiles', label: 'Logo files (PNG / JPG)', hint: 'High-res, transparent background preferred' },
    { key: 'brandGuidelines', label: 'Brand guidelines (PDF, if any)', hint: 'Fonts, colors, usage rules' },
    { key: 'webinarSlides', label: 'Webinar / workshop slides', hint: 'Including offer slides' },
    { key: 'bonusMockups', label: 'Bonus mockups (if any)', hint: 'PDF mockups, course thumbnails, etc.' },
    { key: 'oldAdsPages', label: 'Old ads and landing pages (links)', hint: 'Previous creatives we can reference' },
  ];

  return (
    <div className="form-card animate-fadeIn">
      <StepHeader
        icon={<FileImage className="w-6 h-6 text-sky-600" />}
        section="Section 2"
        title="Design & Brand Assets"
        subtitle="Share all files as Google Drive links with full access"
      />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
        <p className="text-amber-800 text-sm font-medium">
          Important: All files must be shared via Google Drive links. Ensure "Anyone with the link can view" access is enabled before pasting links below.
        </p>
      </div>

      <div className="space-y-8 mt-2">
        <SectionDivider title="VISUAL ASSETS" />
        <div className="grid grid-cols-1 gap-4">
          {visualFields.map(field => (
            <AssetLinkField
              key={field.key}
              label={field.label}
              hint={field.hint}
              value={(formData as any)[field.key]}
              onChange={(v: string) => updateFormData(field.key, v)}
            />
          ))}
        </div>

        <SectionDivider title="BRAND ASSETS" />
        <div className="grid grid-cols-1 gap-4">
          {brandFields.map(field => (
            <AssetLinkField
              key={field.key}
              label={field.label}
              hint={field.hint}
              value={(formData as any)[field.key]}
              onChange={(v: string) => updateFormData(field.key, v)}
            />
          ))}
        </div>
      </div>

      <NavButtons onPrev={onPrev} onNext={onNext} nextLabel="Next: Design Preferences" />
    </div>
  );
}

// ─────────────────────────────────────────────
// STEP 4: DESIGN PREFERENCES
// ─────────────────────────────────────────────
function Step4({ formData, updateFormData, errors, onNext, onPrev }: any) {
  return (
    <div className="form-card animate-fadeIn">
      <StepHeader
        icon={<Palette className="w-6 h-6 text-sky-600" />}
        section="Section 3"
        title="Design Preferences"
        subtitle="Help us match your visual identity precisely"
      />

      <div className="space-y-6 mt-8">
        <FormField label="Preferred colors">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Deep saffron #FF6F00, dark navy #0A1128, white"
            value={formData.preferredColors}
            onChange={e => updateFormData('preferredColors', e.target.value)}
          />
        </FormField>

        <FormField label="Preferred fonts (if any)">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Playfair Display for headings, Inter for body text"
            value={formData.preferredFonts}
            onChange={e => updateFormData('preferredFonts', e.target.value)}
          />
        </FormField>

        <FormField label="Colors or fonts to avoid">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Avoid neon colors, avoid Comic Sans"
            value={formData.colorsToAvoid}
            onChange={e => updateFormData('colorsToAvoid', e.target.value)}
          />
        </FormField>

        <FormField label="Competitor ads or landing pages you like (links)" hint="Paste Google Drive folder or individual URLs">
          <textarea
            className="form-input"
            rows={3}
            placeholder="Paste links to competitor ads, landing pages, or funnels you admire..."
            value={formData.competitorLinks}
            onChange={e => updateFormData('competitorLinks', e.target.value)}
          />
        </FormField>

        <FormField label="Social media handles we can use in creatives">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. @sadhguruanand on Instagram, YouTube: SadhguruAnand"
            value={formData.socialHandles}
            onChange={e => updateFormData('socialHandles', e.target.value)}
          />
        </FormField>

        <FormField label="Any specific design instructions or restrictions">
          <textarea
            className="form-input"
            rows={3}
            placeholder="e.g. Must use the Om symbol, avoid modern minimalism, warm spiritual tones preferred..."
            value={formData.designInstructions}
            onChange={e => updateFormData('designInstructions', e.target.value)}
          />
        </FormField>
      </div>

      <NavButtons onPrev={onPrev} onNext={onNext} nextLabel="Next: Copy & Messaging" />
    </div>
  );
}

// ─────────────────────────────────────────────
// STEP 5: COPY, OFFER & MESSAGING
// ─────────────────────────────────────────────
function Step5({ formData, updateFormData, toggleArray, updateListItem, addListItem, removeListItem, errors, onNext, onPrev }: any) {
  const outcomeOptions = ['Health', 'Wealth', 'Career', 'Relationships', 'Identity / Purpose'];

  return (
    <div className="form-card animate-fadeIn">
      <StepHeader
        icon={<MessageSquare className="w-6 h-6 text-sky-600" />}
        section="Section 4"
        title="Copy, Offer & Messaging"
        subtitle="The core of your funnel — audience, transformation, proof, and offer"
      />

      <div className="space-y-8 mt-8">

        <SectionDivider title="WORKSHOP / WEBINAR DETAILS" />

        <FormField label="Title of the webinar / workshop / masterclass">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Unlock Your Destiny with Vedic Astrology"
            value={formData.webinarTitle}
            onChange={e => updateFormData('webinarTitle', e.target.value)}
          />
        </FormField>

        <FormField label="Final masterclass name (if decided)">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. The Chandra Kala Nadi Masterclass"
            value={formData.masterclassName}
            onChange={e => updateFormData('masterclassName', e.target.value)}
          />
        </FormField>

        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="Recording link of past webinar/workshop">
            <input type="url" className="form-input" placeholder="https://drive.google.com/..." value={formData.recordingLink} onChange={e => updateFormData('recordingLink', e.target.value)} />
          </FormField>
          <FormField label="Pitch deck / presentation link">
            <input type="url" className="form-input" placeholder="https://drive.google.com/..." value={formData.pitchDeckLink} onChange={e => updateFormData('pitchDeckLink', e.target.value)} />
          </FormField>
        </div>

        <SectionDivider title="TARGET AUDIENCE" />

        <FormField label="Describe your ideal target audience in detail *" hint="Age, gender, profession, income, habits, beliefs, triggers, buying behaviour">
          <textarea
            className={`form-input ${errors.targetAudience ? 'border-red-400' : ''}`}
            rows={5}
            placeholder="e.g. 30–60 year olds across all professions plus housewives, facing career confusion or life challenges, looking for clarity through proven astrology..."
            value={formData.targetAudience}
            onChange={e => updateFormData('targetAudience', e.target.value)}
          />
          {errors.targetAudience && <ErrorMsg>{errors.targetAudience}</ErrorMsg>}
        </FormField>

        <FormField label="Top 5 biggest problems your prospects are facing today">
          <DynamicList
            items={formData.topProblems}
            placeholder="e.g. Struggling to reach new clients, lack of digital presence..."
            onUpdate={(i: number, v: string) => updateListItem('topProblems', i, v)}
            onAdd={() => addListItem('topProblems', 5)}
            onRemove={(i: number) => removeListItem('topProblems', i)}
            maxItems={5}
          />
        </FormField>

        <FormField label="Top 8–10 recurring problems your clients face regularly">
          <DynamicList
            items={formData.recurringProblems}
            placeholder="e.g. Career confusion, relationship issues, financial stagnation..."
            onUpdate={(i: number, v: string) => updateListItem('recurringProblems', i, v)}
            onAdd={() => addListItem('recurringProblems', 10)}
            onRemove={(i: number) => removeListItem('recurringProblems', i)}
            maxItems={10}
          />
        </FormField>

        <FormField label="Five things stopping them from achieving the success they want">
          <DynamicList
            items={formData.stoppingFactors}
            placeholder="e.g. Destiny and karma, lack of knowledge, wrong guidance..."
            onUpdate={(i: number, v: string) => updateListItem('stoppingFactors', i, v)}
            onAdd={() => addListItem('stoppingFactors', 5)}
            onRemove={(i: number) => removeListItem('stoppingFactors', i)}
            maxItems={5}
          />
        </FormField>

        <SectionDivider title="TRANSFORMATION & OUTCOME" />

        <FormField label="Describe the journey of your webinar/workshop" hint="Point A (pain) → Point B → Point C → Final transformation">
          <div className="space-y-3">
            {[
              { key: 'transformationA', label: 'Point A — Pain / Starting Point', ph: 'e.g. Being in the wrong profession, career confusion...' },
              { key: 'transformationB', label: 'Point B — Hurdles / Realisation', ph: 'e.g. Understanding why they\'re stuck, identifying root causes...' },
              { key: 'transformationC', label: 'Point C — Solution / New Path', ph: 'e.g. Clarity on the right direction using Vedic astrology...' },
              { key: 'transformationFinal', label: 'Final Transformation', ph: 'e.g. Living a purpose-driven life with career clarity and improved relationships...' }
            ].map(step => (
              <div key={step.key}>
                <label className="text-xs font-semibold text-slate-600 block mb-1">{step.label}</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={step.ph}
                  value={(formData as any)[step.key]}
                  onChange={e => updateFormData(step.key, e.target.value)}
                />
              </div>
            ))}
          </div>
        </FormField>

        <FormField label="What does success look like for your prospect?" hint="Health / Wealth / Career / Relationships / Identity">
          <TogglePills options={outcomeOptions} selected={formData.successOutcome} onToggle={(v: string) => toggleArray('successOutcome', v)} />
        </FormField>

        <FormField label="What outcome does your prospect get by attending?" hint="Tangible + emotional + skill-based">
          <textarea
            className="form-input"
            rows={3}
            placeholder="e.g. Clarity of thoughts, understanding their life path, tools to navigate challenges..."
            value={formData.prospectOutcome}
            onChange={e => updateFormData('prospectOutcome', e.target.value)}
          />
        </FormField>

        <SectionDivider title="OFFER & VALUE" />

        <FormField label="What is the main offer in the webinar/workshop? *">
          <textarea
            className={`form-input ${errors.mainOffer ? 'border-red-400' : ''}`}
            rows={3}
            placeholder="e.g. Astrology as a science for the betterment of life — used practically, not superstitiously..."
            value={formData.mainOffer}
            onChange={e => updateFormData('mainOffer', e.target.value)}
          />
          {errors.mainOffer && <ErrorMsg>{errors.mainOffer}</ErrorMsg>}
        </FormField>

        <FormField label="Top benefits of joining">
          <DynamicList
            items={formData.topBenefits}
            placeholder="e.g. Learn Vedic skills taught by very few people..."
            onUpdate={(i: number, v: string) => updateListItem('topBenefits', i, v)}
            onAdd={() => addListItem('topBenefits', 8)}
            onRemove={(i: number) => removeListItem('topBenefits', i)}
            maxItems={8}
          />
        </FormField>

        <FormField label="Three to five reasons why they should attend NOW">
          <DynamicList
            items={formData.reasonsToAttend}
            placeholder="e.g. Limited seats, exclusive live Q&A with the Guru..."
            onUpdate={(i: number, v: string) => updateListItem('reasonsToAttend', i, v)}
            onAdd={() => addListItem('reasonsToAttend', 5)}
            onRemove={(i: number) => removeListItem('reasonsToAttend', i)}
            maxItems={5}
          />
        </FormField>

        <FormField label="Bonuses included (if any)">
          <textarea
            className="form-input"
            rows={2}
            placeholder="e.g. To become a Guru you learn from a Guru — bonus 1:1 session included..."
            value={formData.bonuses}
            onChange={e => updateFormData('bonuses', e.target.value)}
          />
        </FormField>

        <SectionDivider title="PROOF & CREDIBILITY" />

        <FormField label="Highlight numbers we can showcase" hint="Years, clients, students, revenue, milestones">
          <textarea
            className="form-input"
            rows={2}
            placeholder="e.g. 25+ years of experience, 5,000+ consultations, 98% accuracy rate..."
            value={formData.credibilityNumbers}
            onChange={e => updateFormData('credibilityNumbers', e.target.value)}
          />
        </FormField>

        <FormField label="Results from previous batches or community">
          <textarea
            className="form-input"
            rows={2}
            placeholder="e.g. Students have gone on to run successful astrology practices..."
            value={formData.previousResults}
            onChange={e => updateFormData('previousResults', e.target.value)}
          />
        </FormField>

        <FormField label="Credibility statement we can highlight">
          <textarea
            className="form-input"
            rows={2}
            placeholder="e.g. Trained by the most proficient Gurus, expert in medical astrology..."
            value={formData.credibilityStatement}
            onChange={e => updateFormData('credibilityStatement', e.target.value)}
          />
        </FormField>

        <FormField label="Any personal story or detail not easily found online">
          <textarea
            className="form-input"
            rows={4}
            placeholder="e.g. I have been trained by the most proficient gurus in this field. Expert in medical astrology which helps detect disease and give solutions even by mantra healing..."
            value={formData.personalStory}
            onChange={e => updateFormData('personalStory', e.target.value)}
          />
        </FormField>

        <SectionDivider title="TEACHING METHOD" />

        <FormField label="How do you help prospects achieve the result?" hint="Your unique approach and methodology">
          <textarea
            className="form-input"
            rows={3}
            placeholder="e.g. Like a GPS — Guru Position System — guiding you toward your destination with the best possible routes..."
            value={formData.teachingMethod}
            onChange={e => updateFormData('teachingMethod', e.target.value)}
          />
        </FormField>

        <FormField label="What exactly will they learn?">
          <textarea
            className="form-input"
            rows={3}
            placeholder="e.g. Everything about astrology that helps them earn, help others, and guide families through critical life decisions..."
            value={formData.whatTheyLearn}
            onChange={e => updateFormData('whatTheyLearn', e.target.value)}
          />
        </FormField>

        <FormField label="What framework or system do you use?">
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Chandra Kala Nadi — an ancient proprietary system"
            value={formData.framework}
            onChange={e => updateFormData('framework', e.target.value)}
          />
        </FormField>

        <FormField label="Specific topics or skills covered in the workshop">
          <textarea
            className="form-input"
            rows={3}
            placeholder="e.g. Career guidance, marriage compatibility, business partnerships, health predictions, house buying decisions..."
            value={formData.workshopTopics}
            onChange={e => updateFormData('workshopTopics', e.target.value)}
          />
        </FormField>

        <FormField label="Any ad ideas that have worked in the past or you feel can work now">
          <textarea
            className="form-input"
            rows={2}
            placeholder="e.g. No specific ad ideas / Testimonial-based ads / Authority hook: 25 years, 5000+ clients..."
            value={formData.adIdeas}
            onChange={e => updateFormData('adIdeas', e.target.value)}
          />
        </FormField>
      </div>

      <NavButtons onPrev={onPrev} onNext={onNext} nextLabel="Generate Onboarding Brief" isLast />
    </div>
  );
}

// ─────────────────────────────────────────────
// STEP 6: ADDITIONAL INFO + REVIEW
// ─────────────────────────────────────────────
function Step6({ formData, updateFormData, briefId, webhookStatus, onResend, onEdit, onNewBrief, onCopy, score, generateBriefText }: any) {
  const handlePrint = () => window.print();
  const handleEmail = () => {
    const sub = `Onboarding Brief — ${formData.brandName || 'Client'} (${briefId})`;
    window.location.href = `mailto:?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(generateBriefText())}`;
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Additional Info card */}
      <div className="form-card">
        <StepHeader
          icon={<CheckCircle2 className="w-6 h-6 text-sky-600" />}
          section="Section 5"
          title="Additional Information"
          subtitle="Final speaker details and confirmation before generating your brief"
        />
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <FormField label="Speaker Name">
            <input type="text" className="form-input" placeholder="e.g. Sadhguru Anand" value={formData.speakerName} onChange={e => updateFormData('speakerName', e.target.value)} />
          </FormField>
          <FormField label="Speaker Designation">
            <input type="text" className="form-input" placeholder="e.g. Vedic Astrology Grandmaster" value={formData.speakerDesignation} onChange={e => updateFormData('speakerDesignation', e.target.value)} />
          </FormField>
        </div>
        <FormField label="Logos or credentials to show with designation (Google Drive link)">
          <input type="url" className="form-input mt-4" placeholder="https://drive.google.com/..." value={formData.credentialsLogos} onChange={e => updateFormData('credentialsLogos', e.target.value)} />
        </FormField>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <FormField label="Funnel type (final confirmation)">
            <input type="text" className="form-input" placeholder="e.g. Paid Workshop + High-Ticket Backend" value={formData.funnelTypeFinal} onChange={e => updateFormData('funnelTypeFinal', e.target.value)} />
          </FormField>
          <FormField label="Free or Paid (final confirmation)">
            <input type="text" className="form-input" placeholder="e.g. Paid — ₹999 front-end" value={formData.funnelPricingFinal} onChange={e => updateFormData('funnelPricingFinal', e.target.value)} />
          </FormField>
        </div>
        <p className="text-sm text-slate-500 mt-4 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
          Your brief will be automatically submitted to our CRM when you reach this step.
        </p>
      </div>

      {/* Two-col layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Brief summary */}
        <div className="lg:col-span-2">
          <div className="form-card">
            <div className="bg-gradient-to-r from-sky-600 to-sky-500 text-white p-5 -m-6 mb-6 rounded-t-2xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sky-100 text-xs font-semibold uppercase tracking-widest mb-1">Exponential World AI</p>
                  <h2 className="text-xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Client Onboarding Brief
                  </h2>
                  <p className="text-sky-100 text-sm mt-1">For Coaches, Creators & Knowledge Businesses</p>
                  <p className="text-sky-200 text-xs mt-1">Generated: {new Date().toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sky-200 text-xs">Brief ID</p>
                  <p className="font-mono font-bold text-lg">{briefId}</p>
                  {webhookStatus === 'success' && (
                    <span className="inline-flex items-center gap-1 bg-green-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold mt-2">
                      <CheckCircle2 className="w-3 h-3" /> Sent
                    </span>
                  )}
                  {webhookStatus === 'error' && (
                    <span className="inline-flex items-center gap-1 bg-red-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold mt-2">
                      <AlertCircle className="w-3 h-3" /> Failed
                    </span>
                  )}
                  {webhookStatus === 'sending' && (
                    <span className="inline-flex items-center gap-1 bg-yellow-400 text-white px-2 py-0.5 rounded-full text-xs font-semibold mt-2">
                      <RotateCw className="w-3 h-3 animate-spin" /> Sending
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Section 0 */}
              <BriefSection icon="📈" title="Current State & Future Vision">
                <BriefRow label="Current Business" value={formData.currentBusiness} />
                <BriefRow label="Monthly Revenue" value={formData.currentRevenue} />
                <BriefRow label="What's Working" value={formData.workingWell} />
                <BriefRow label="What's Not Working" value={formData.notWorking} />
                <BriefRow label="Marketing Channels" value={formData.marketingChannels.join(', ')} />
                <BriefRow label="12-Month Vision" value={formData.successIn12Months} />
                <BriefRow label="Revenue Target" value={formData.targetMonthlyRevenue} />
                <BriefRow label="Business Type" value={formData.longTermBusiness.join(', ')} />
                <BriefRow label="Known For" value={formData.knownFor} />
                <BriefRow label="Success Unlocks" value={formData.funnelSuccessUnlocks.join(', ')} />
              </BriefSection>

              {/* Section 1 */}
              <BriefSection icon="🚀" title="Business & Funnel Overview">
                <BriefRow label="Brand Name" value={formData.brandName} />
                <BriefRow label="Website" value={formData.website} />
                <BriefRow label="Primary Goal" value={formData.primaryFunnelGoal.join(', ')} />
                <BriefRow label="Funnel Type" value={formData.funnelType.join(', ')} />
                <BriefRow label="Pricing Model" value={formData.funnelPricing} />
                <BriefRow label="Ticket Price" value={formData.ticketPrice} />
                <BriefRow label="Backend Offer" value={formData.backendUpsell} />
                <BriefRow label="Revenue Target" value={formData.funnelRevenueTarget} />
              </BriefSection>

              {/* Section 2 */}
              <BriefSection icon="📁" title="Design & Brand Assets">
                {[
                  ['Mentor Images', formData.mentorImages], ['Lifestyle Images', formData.lifestyleImages],
                  ['Crowd Images', formData.crowdImages], ['Testimonials', formData.testimonials],
                  ['Success Videos', formData.successVideos], ['B-Roll Videos', formData.brollVideos],
                  ['Awards Images', formData.awardsImages], ['Media Images', formData.mediaImages],
                  ['Logo Files', formData.logoFiles], ['Brand Guidelines', formData.brandGuidelines],
                  ['Webinar Slides', formData.webinarSlides], ['Bonus Mockups', formData.bonusMockups],
                  ['Old Ads/Pages', formData.oldAdsPages],
                ].filter(([, v]) => v).map(([label, value]) => (
                  <BriefRow key={label as string} label={label as string} value={value as string} isLink />
                ))}
              </BriefSection>

              {/* Section 3 */}
              <BriefSection icon="🎨" title="Design Preferences">
                <BriefRow label="Preferred Colors" value={formData.preferredColors} />
                <BriefRow label="Preferred Fonts" value={formData.preferredFonts} />
                <BriefRow label="Avoid" value={formData.colorsToAvoid} />
                <BriefRow label="Competitor References" value={formData.competitorLinks} />
                <BriefRow label="Social Handles" value={formData.socialHandles} />
                <BriefRow label="Design Instructions" value={formData.designInstructions} />
              </BriefSection>

              {/* Section 4 */}
              <BriefSection icon="💬" title="Copy, Offer & Messaging">
                <BriefRow label="Webinar Title" value={formData.webinarTitle} />
                <BriefRow label="Masterclass Name" value={formData.masterclassName} />
                <BriefRow label="Target Audience" value={formData.targetAudience} />
                {formData.topProblems.filter((p: string) => p).length > 0 && (
                  <BriefList label="Top Problems" items={formData.topProblems.filter((p: string) => p)} />
                )}
                {formData.stoppingFactors.filter((f: string) => f).length > 0 && (
                  <BriefList label="Stopping Factors" items={formData.stoppingFactors.filter((f: string) => f)} />
                )}
                <div className="p-3 bg-sky-50 rounded-lg">
                  <p className="text-xs font-semibold text-sky-700 mb-2">TRANSFORMATION JOURNEY</p>
                  {formData.transformationA && <p className="text-sm text-slate-700"><span className="font-medium">A:</span> {formData.transformationA}</p>}
                  {formData.transformationB && <p className="text-sm text-slate-700 mt-1"><span className="font-medium">B:</span> {formData.transformationB}</p>}
                  {formData.transformationC && <p className="text-sm text-slate-700 mt-1"><span className="font-medium">C:</span> {formData.transformationC}</p>}
                  {formData.transformationFinal && <p className="text-sm text-slate-700 mt-1"><span className="font-medium">Final:</span> {formData.transformationFinal}</p>}
                </div>
                <BriefRow label="Main Offer" value={formData.mainOffer} />
                {formData.topBenefits.filter((b: string) => b).length > 0 && (
                  <BriefList label="Top Benefits" items={formData.topBenefits.filter((b: string) => b)} />
                )}
                <BriefRow label="Personal Story" value={formData.personalStory} />
                <BriefRow label="Teaching Method" value={formData.teachingMethod} />
                <BriefRow label="Framework" value={formData.framework} />
                <BriefRow label="Credibility Numbers" value={formData.credibilityNumbers} />
              </BriefSection>

              {/* Section 5 */}
              {(formData.speakerName || formData.speakerDesignation) && (
                <BriefSection icon="🎤" title="Speaker Details">
                  <BriefRow label="Speaker Name" value={formData.speakerName} />
                  <BriefRow label="Designation" value={formData.speakerDesignation} />
                  <BriefRow label="Credentials/Logos" value={formData.credentialsLogos} isLink />
                </BriefSection>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Exponential World AI — Performance Engineered. Not Hoped.</p>
            </div>
          </div>
        </div>

        {/* Actions panel */}
        <div className="space-y-4">
          <div className="form-card">
            <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Actions</h3>
            <div className="space-y-2">
              <button onClick={onCopy} className="w-full btn-primary text-sm flex items-center justify-center gap-2">
                <Copy className="w-4 h-4" /> Copy Brief
              </button>
              <button onClick={handlePrint} className="w-full btn-secondary text-sm flex items-center justify-center gap-2">
                <Printer className="w-4 h-4" /> Print / Save PDF
              </button>
              <button onClick={handleEmail} className="w-full btn-secondary text-sm flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" /> Email Brief
              </button>
              {webhookStatus === 'error' && (
                <button onClick={onResend} className="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <RotateCw className="w-4 h-4" /> Retry Webhook
                </button>
              )}
              <button onClick={onEdit} className="w-full btn-secondary text-sm flex items-center justify-center gap-2">
                <Pencil className="w-4 h-4" /> Edit Brief
              </button>
              <button onClick={onNewBrief} className="w-full bg-red-50 hover:bg-red-100 text-red-600 text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Trash2 className="w-4 h-4" /> New Brief
              </button>
            </div>
          </div>

          {/* Score card */}
          <div className="form-card bg-gradient-to-br from-sky-50 to-sky-100 border-sky-200">
            <h3 className="font-bold text-sky-900 text-sm uppercase tracking-wide mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Completeness Score
            </h3>
            <div className="flex justify-center mb-4">
              <div className="relative w-28 h-28">
                <svg className="w-full h-full -rotate-90">
                  <circle cx="56" cy="56" r="48" stroke="#BAE6FD" strokeWidth="8" fill="none" />
                  <circle
                    cx="56" cy="56" r="48" stroke="#0EA5E9" strokeWidth="8" fill="none"
                    strokeDasharray={`${(score / 100) * 301.59} 301.59`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-sky-700">{score}</span>
                  <span className="text-xs text-sky-600">/ 100</span>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-sky-900 font-medium">
              {score >= 80 ? 'Excellent — highly detailed!' : score >= 55 ? 'Good — a few gaps remain.' : 'Add more details for a stronger brief.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// REUSABLE COMPONENTS
// ─────────────────────────────────────────────

function StepHeader({ icon, section, title, subtitle }: any) {
  return (
    <div className="flex items-start gap-4 mb-8 pb-6 border-b border-slate-100">
      <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center flex-shrink-0 border border-sky-100">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-0.5">{section}</p>
        <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h2>
        <p className="text-slate-500 text-sm mt-1">{subtitle}</p>
      </div>
    </div>
  );
}

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <div className="h-px flex-1 bg-slate-200" />
      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">{title}</span>
      <div className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

function FormField({ label, hint, children }: any) {
  return (
    <div>
      <label className="form-label">{label}</label>
      {hint && <p className="text-xs text-slate-400 mb-2 -mt-1">{hint}</p>}
      {children}
    </div>
  );
}

function TogglePills({ options, selected, onToggle }: any) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt: string) => (
        <button
          key={opt}
          type="button"
          onClick={() => onToggle(opt)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${selected.includes(opt) ? 'bg-sky-500 border-sky-500 text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'}`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function AssetLinkField({ label, hint, value, onChange }: any) {
  return (
    <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
      <div className="flex-1">
        <label className="text-sm font-semibold text-slate-800 block mb-0.5">{label}</label>
        {hint && <p className="text-xs text-slate-400 mb-2">{hint}</p>}
        <input
          type="url"
          className="form-input bg-white text-sm"
          placeholder="https://drive.google.com/..."
          value={value}
          onChange={e => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}

function DynamicList({ items, placeholder, onUpdate, onAdd, onRemove, maxItems }: any) {
  return (
    <div className="space-y-2">
      {items.map((item: string, i: number) => (
        <div key={i} className="flex gap-2">
          <span className="flex-shrink-0 w-6 h-11 flex items-center justify-center text-xs font-bold text-slate-400">{i + 1}.</span>
          <input
            type="text"
            className="form-input flex-1"
            placeholder={placeholder}
            value={item}
            onChange={e => onUpdate(i, e.target.value)}
          />
          {items.length > 1 && (
            <button type="button" onClick={() => onRemove(i)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      ))}
      {items.length < maxItems && (
        <button type="button" onClick={onAdd} className="text-sky-600 hover:text-sky-700 font-semibold text-sm flex items-center gap-1 mt-1">
          <Plus className="w-4 h-4" /> Add row
        </button>
      )}
    </div>
  );
}

function NavButtons({ onPrev, onNext, nextLabel = 'Next', isLast = false }: any) {
  return (
    <div className="flex justify-between mt-10 pt-6 border-t border-slate-100">
      <button onClick={onPrev} className="btn-secondary">
        <ChevronLeft className="w-4 h-4 mr-1 inline" /> Back
      </button>
      <button onClick={onNext} className={`btn-primary ${isLast ? 'bg-gradient-to-r from-sky-500 to-sky-600 shadow-lg shadow-sky-200' : ''}`}>
        {nextLabel} <ChevronRight className="w-4 h-4 ml-1 inline" />
      </button>
    </div>
  );
}

function ErrorMsg({ children }: any) {
  return <p className="form-error mt-1"><AlertCircle className="w-3.5 h-3.5" />{children}</p>;
}

function BriefSection({ icon, title, children }: any) {
  return (
    <div className="border-l-4 border-sky-400 pl-4">
      <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2 text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <span>{icon}</span> {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function BriefRow({ label, value, isLink = false }: any) {
  if (!value) return null;
  return (
    <div className="flex gap-2">
      <span className="text-xs font-semibold text-slate-500 min-w-[130px] pt-0.5">{label}</span>
      {isLink && value.startsWith('http') ? (
        <a href={value} target="_blank" rel="noopener noreferrer" className="text-sky-600 text-sm hover:underline break-all">{value}</a>
      ) : (
        <span className="text-slate-800 text-sm">{value}</span>
      )}
    </div>
  );
}

function BriefList({ label, items }: any) {
  if (!items?.length) return null;
  return (
    <div>
      <span className="text-xs font-semibold text-slate-500 block mb-1">{label}</span>
      <ul className="list-disc list-inside text-sm text-slate-800 space-y-0.5">
        {items.map((item: string, i: number) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}

function ConfirmModal({ title, message, onConfirm, onCancel }: any) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 animate-fadeIn">
        <h3 className="text-lg font-bold text-slate-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h3>
        <p className="text-slate-600 text-sm mb-6">{message}</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 btn-secondary text-sm">Cancel</button>
          <button onClick={onConfirm} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm">Confirm</button>
        </div>
      </div>
    </div>
  );
}

export default App;
