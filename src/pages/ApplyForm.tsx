// src/pages/ApplyForm.tsx - FINAL COMPLETE VERSION WITH STYLISH HEADER + UNIQUE VOICE NOTE HELP SECTION
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function ApplyForm() {
  const { jobId } = useParams<{ jobId: string }>();
  const [job, setJob] = useState<{ title: string; description: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    city: '',
    englishLevel: '',
    workArrangement: '',
    internationalExposure: '',
    heardFrom: '',
    salaryExpectation: '',
    position: '',
  });

  const [resume, setResume] = useState<File | null>(null);
  const [voiceNote, setVoiceNote] = useState<File | null>(null);

  const [errors, setErrors] = useState({
    firstName: false,
    lastName: false,
    phone: false,
    email: false,
    englishLevel: false,
    workArrangement: false,
    position: false,
    voiceNote: false,
  });

  useEffect(() => {
    const fetchJob = async () => {
      if (!jobId) return;
      try {
        const res = await axios.get(`/recruitment/job-posts/${jobId}`);
        setJob(res.data);
      } catch (err) {
        toast.error('Invalid or expired job link');
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [jobId]);

  const validateAndSubmit = async () => {
    const newErrors = {
      firstName: !formData.firstName.trim(),
      lastName: !formData.lastName.trim(),
      phone: !formData.phone.trim(),
      email: !formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email),
      englishLevel: !formData.englishLevel,
      workArrangement: !formData.workArrangement,
      position: !formData.position,
      voiceNote: !voiceNote,
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some((v) => v)) {
      toast.error('Please fill all required fields correctly');
      return;
    }

    setSubmitting(true);

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (resume) data.append('resume', resume);
    data.append('voiceNote', voiceNote!);

    try {
      await axios.post(`/recruitment/apply/${jobId}`, data);
      toast.success('Application submitted successfully to Careflare!');
    } catch (err) {
      toast.error('Submission failed. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl text-gray-700">Loading application form...</div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-2xl text-red-600 font-medium">Invalid or expired job link</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <Card className="border-0 shadow-2xl overflow-hidden">
          {/* STYLISH MODERN HEADER WITH GRADIENT + WAVE CURVE */}
          <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-purple-800 text-white px-8 py-16 overflow-hidden">
            <svg
              className="absolute bottom-0 left-0 w-full h-32"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
            >
              <path
                fill="#ffffff"
                fillOpacity="1"
                d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,122.7C1248,107,1344,85,1392,74.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              ></path>
            </svg>

            <div className="relative z-10 text-center">
              <h1 className="text-5xl font-extrabold mb-4 tracking-tight">Careflare</h1>
              <h2 className="text-3xl font-semibold opacity-95">{job.title}</h2>
              <p className="mt-6 text-lg opacity-80"></p>
                    <p className="mt-6 text-lg opacity-80"></p>
            </div>
          </div>

          <CardContent className="p-8 md:p-12 space-y-12 bg-white">
            {/* Job Description */}
            <div className="border-b border-gray-300 pb-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Job Description</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-base">
                {job.description || 'No description available at this time.'}
              </p>
            </div>

            {/* Position Applied For */}
            <div className="space-y-3">
              <Label className="text-lg font-semibold text-gray-900">
                Position Applied For <span className="text-red-600">*</span>
              </Label>
              <Select value={formData.position} onValueChange={(val) => setFormData({ ...formData, position: val })}>
                <SelectTrigger className={cn("w-full h-12 text-base", errors.position && "border-red-500")}>
                  <SelectValue placeholder="Select a position" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ecommerce">E-commerce Expert</SelectItem>
                  <SelectItem value="software">Software Engineer</SelectItem>
                  <SelectItem value="ppc">PPC Expert</SelectItem>
                  <SelectItem value="support">Customer Support</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.position && <p className="text-red-600 text-sm mt-1">This field is required</p>}
            </div>

            {/* Personal Information */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label className="text-base font-medium">First Name <span className="text-red-600">*</span></Label>
                  <Input placeholder="e.g. Muhammad" className={cn("h-12 text-base", errors.firstName && "border-red-500")} value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
                  {errors.firstName && <p className="text-red-600 text-sm">This field is required</p>}
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-medium">Last Name <span className="text-red-600">*</span></Label>
                  <Input placeholder="e.g. Ahmed" className={cn("h-12 text-base", errors.lastName && "border-red-500")} value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
                  {errors.lastName && <p className="text-red-600 text-sm">This field is required</p>}
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-medium">Email Address <span className="text-red-600">*</span></Label>
                  <Input type="email" placeholder="e.g. name@example.com" className={cn("h-12 text-base", errors.email && "border-red-500")} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                  {errors.email && <p className="text-red-600 text-sm">Please enter a valid email</p>}
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-medium">Cell Phone <span className="text-red-600">*</span></Label>
                  <Input placeholder="e.g. 0300 1234567" className={cn("h-12 text-base", errors.phone && "border-red-500")} value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  {errors.phone && <p className="text-red-600 text-sm">This field is required</p>}
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-medium">Residing City</Label>
                  <Input placeholder="e.g. Lahore, Karachi, Islamabad" className="h-12 text-base" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-medium">English Proficiency <span className="text-red-600">*</span></Label>
                  <Select value={formData.englishLevel} onValueChange={(val) => setFormData({ ...formData, englishLevel: val })}>
                    <SelectTrigger className={cn("h-12", errors.englishLevel && "border-red-500")}>
                      <SelectValue placeholder="Select your level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="extraordinary">Extraordinary</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="satisfactory">Satisfactory</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.englishLevel && <p className="text-red-600 text-sm">This field is required</p>}
                </div>
              </div>
            </div>

            {/* Preferred Work Arrangement */}
            <div className="space-y-4">
              <Label className="text-lg font-semibold text-gray-900">
                Preferred Work Arrangement <span className="text-red-600">*</span>
              </Label>
              <RadioGroup value={formData.workArrangement} onValueChange={(val) => setFormData({ ...formData, workArrangement: val })}>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="onsite" id="onsite" />
                    <Label htmlFor="onsite" className="cursor-pointer text-base font-normal">On-Site</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="remote" id="remote" />
                    <Label htmlFor="remote" className="cursor-pointer text-base font-normal">Remote</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="both" id="both" />
                    <Label htmlFor="both" className="cursor-pointer text-base font-normal">Both (On-Site & Remote)</Label>
                  </div>
                </div>
              </RadioGroup>
              {errors.workArrangement && <p className="text-red-600 text-sm mt-2">This field is required</p>}
            </div>

            {/* Additional Questions */}
            <div className="space-y-10">
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  Do you have any exposure to international campaigns? If yes, describe your role and relevant experience.
                </Label>
                <Textarea placeholder="Briefly describe your experience (if any)..." className="min-h-32 text-base" value={formData.internationalExposure} onChange={(e) => setFormData({ ...formData, internationalExposure: e.target.value })} />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium">How did you hear about Careflare?</Label>
                <Textarea placeholder="e.g. LinkedIn, friend referral, job portal, website, etc." className="min-h-24 text-base" value={formData.heardFrom} onChange={(e) => setFormData({ ...formData, heardFrom: e.target.value })} />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-medium">Salary Expectations (PKR per month)</Label>
                <Input placeholder="e.g. 150,000 - 200,000" className="h-12 text-base" value={formData.salaryExpectation} onChange={(e) => setFormData({ ...formData, salaryExpectation: e.target.value })} />
              </div>
            </div>

            {/* Attachments Section */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Attachments</h3>
              <div className="space-y-10">
                {/* Resume */}
                <div className="space-y-3">
                  <Label className="text-base font-medium">Resume (PDF) <span className="text-gray-500 font-normal">(Optional)</span></Label>
                  <Input type="file" accept=".pdf" className="h-12 cursor-pointer" onChange={(e) => setResume(e.target.files?.[0] || null)} />
                </div>

                {/* Voice Note with Beautiful Unique Help Box */}
                <div className="space-y-3">
                  <Label className="text-base font-medium">
                    Voice Note (2-3 minutes) <span className="text-red-600">*</span>
                  </Label>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Record a clear 2-3 minute introduction: Tell us about yourself, your relevant experience, and why you're excited to join Careflare. 
                    Speak confidently in a quiet room for the best quality!
                  </p>
                  
                  {/* Unique & Helpful Recording Guide Box */}
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6 shadow-sm">
                    <p className="text-base font-semibold text-indigo-800 mb-4 flex items-center">
                      <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Quick Recording Guides
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                      <div>
                        <p className="font-medium text-gray-800 mb-2"> On Android</p>
                        <p className="text-gray-700 mb-2">Open the built-in <strong>Recorder</strong> or "Voice Recorder" app → Tap the red button → Record → Save as MP3/M4A.</p>
                        <a 
                          href="https://support.google.com/android/answer/9075927" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-purple-700 hover:underline font-medium"
                        >
                          → Full Google Guide
                        </a>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 mb-2"> On iPhone</p>
                        <p className="text-gray-700 mb-2">Open <strong>Voice Memos</strong> app → Tap red record button → Stop when done → Share/Save the file.</p>
                        <a 
                          href="https://support.apple.com/guide/iphone/make-a-recording-iph4d2a39a3b/ios" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-purple-700 hover:underline font-medium"
                        >
                          → Official Apple Guide
                        </a>
                      </div>
                    </div>
                    
                    <p className="text-xs text-gray-600 mt-5 italic">
                      💡 Pro Tip: Use headphones with a mic and hold the phone 6-8 inches away for crystal-clear audio!
                    </p>
                  </div>

                  <Input
                    type="file"
                    accept=".mp3,.wav,.m4a,.ogg,.aac,audio/*"
                    className={cn("h-12 cursor-pointer", errors.voiceNote && "border-red-500")}
                    onChange={(e) => setVoiceNote(e.target.files?.[0] || null)}
                  />
                  {errors.voiceNote && <p className="text-red-600 text-sm mt-1">Voice note is required</p>}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-8 flex justify-end">
              <Button
                onClick={validateAndSubmit}
                disabled={submitting}
                className="bg-purple-700 hover:bg-purple-800 text-white font-medium px-10 py-6 text-lg rounded-md shadow-md transition-all"
              >
                {submitting ? 'Submitting Application...' : 'Submit Application'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}