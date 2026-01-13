// src/pages/recruitment/ApplicantsList.tsx - FINAL COMPLETE VERSION
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Mail, Phone, MapPin, Briefcase, Calendar, FileText, Mic, ArrowLeft, CheckCircle, XCircle, Trash2 } from 'lucide-react';
import { toast } from '@/components/ui/sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const BACKEND_URL = 'http://localhost:5000';

export default function ApplicantsList() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<any[]>([]);
  const [job, setJob] = useState<{ title: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const fetchData = async () => {
      if (!jobId) {
        toast.error('Invalid job');
        setLoading(false);
        return;
      }

      try {
        const jobRes = await axios.get(`/recruitment/job-posts/${jobId}`);
        setJob(jobRes.data);

        const appRes = await axios.get(`/recruitment/job-posts/${jobId}/applications`);
        setApplications(appRes.data);
      } catch (err: any) {
        toast.error('Failed to load applicants');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [jobId]);

  const getInitials = (first: string, last: string) => {
    return `${first?.[0] || ''}${last?.[0] || ''}`.toUpperCase();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'shortlisted':
        return <Badge className="bg-green-100 text-green-800 font-medium px-4 py-1">Shortlisted</Badge>;
      case 'rejected':
        return <Badge variant="destructive" className="font-medium px-4 py-1">Rejected</Badge>;
      case 'interview_scheduled':
        return <Badge className="bg-blue-100 text-blue-800 font-medium px-4 py-1">Interview Scheduled</Badge>;
      default:
        return <Badge variant="secondary" className="font-medium px-4 py-1">Pending Review</Badge>;
    }
  };

  const sendReviewEmail = async (appId: string, type: 'shortlist' | 'reject') => {
    try {
      await axios.post(`/recruitment/applications/${appId}/send-email`, { type });
      toast.success(type === 'shortlist' ? 'Shortlist email sent!' : 'Rejection email sent!');

      setApplications(prev => 
        prev.map((app: any) => 
          app._id === appId 
            ? { ...app, status: type === 'shortlist' ? 'shortlisted' : 'rejected' }
            : app
        )
      );
    } catch (err) {
      toast.error('Failed to send email');
    }
  };

  const deleteApplicant = async (appId: string) => {
    try {
      await axios.delete(`/recruitment/applications/${appId}`);
      toast.success('Applicant deleted successfully');
      setApplications(prev => prev.filter((app: any) => app._id !== appId));
    } catch (err) {
      toast.error('Failed to delete applicant');
    }
  };

  const sendCalendarEmail = async (appId: string) => {
    try {
      await axios.post(`/recruitment/applications/${appId}/send-calendar-email`);
      toast.success('Interview calendar email sent!');
      
      setApplications(prev => 
        prev.map((app: any) => 
          app._id === appId 
            ? { ...app, status: 'interview_scheduled' }
            : app
        )
      );
    } catch (err) {
      toast.error('Failed to send calendar email');
    }
  };

  const filteredApplications = applications.filter((app: any) => {
    if (activeTab === 'shortlisted') return app.status === 'shortlisted';
    if (activeTab === 'rejected') return app.status === 'rejected';
    if (activeTab === 'interview') return app.status === 'interview_scheduled';
    return true; // 'all'
  });

  const allCount = applications.length;
  const shortlistedCount = applications.filter(a => a.status === 'shortlisted').length;
  const rejectedCount = applications.filter(a => a.status === 'rejected').length;
  const interviewCount = applications.filter(a => a.status === 'interview_scheduled').length;

  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-8 px-4">
          {/* Header */}
          <div className="mb-10">
            <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard/hr/recruitment')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Jobs
            </Button>

            <div className="flex items-center justify-between mt-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-900">Applicants</h1>
                <p className="text-2xl text-indigo-600 font-semibold mt-2">{job?.title || 'Loading...'}</p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold text-indigo-600">{allCount}</p>
                <p className="text-sm text-gray-600">Total Applications</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-10">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="all">All ({allCount})</TabsTrigger>
              <TabsTrigger value="shortlisted">Shortlisted ({shortlistedCount})</TabsTrigger>
              <TabsTrigger value="interview">Interview Scheduled ({interviewCount})</TabsTrigger>
              <TabsTrigger value="rejected">Rejected ({rejectedCount})</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              {loading ? (
                <div className="text-center py-32">
                  <p className="text-lg text-gray-600">Loading applicants...</p>
                </div>
              ) : filteredApplications.length === 0 ? (
                <Card className="p-20 text-center">
                  <h3 className="text-2xl font-semibold mb-4">No applicants in this category</h3>
                  <p className="text-gray-600">Applications will appear here once received.</p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                  {filteredApplications.map((app) => (
                    <Card key={app._id} className="hover:shadow-2xl transition-shadow bg-white relative">
                      {/* Gradient Top Bar */}
                      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-t-lg"></div>

                      {/* Status Badge - Top Right Corner */}
                      <div className="absolute top-4 right-4 z-10">
                        {getStatusBadge(app.status || 'pending')}
                      </div>

                      <CardHeader className="pt-12 pb-6">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-16 w-16 ring-4 ring-indigo-100">
                            <AvatarFallback className="text-xl font-bold bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
                              {getInitials(app.firstName, app.lastName)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-2xl">{app.firstName} {app.lastName}</CardTitle>
                            <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                              <Briefcase className="w-4 h-4" />
                              {app.position || 'Position not specified'}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-4">
                          <Badge variant="outline">{app.englishLevel || 'English level not specified'}</Badge>
                          <Badge variant="outline">{app.workArrangement || 'Work arrangement not specified'}</Badge>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-6">
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-indigo-600" />
                            <span className="text-sm font-medium">{app.email}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-indigo-600" />
                            <span className="text-sm font-medium">{app.phone}</span>
                          </div>
                          {app.city && (
                            <div className="flex items-center gap-3">
                              <MapPin className="w-5 h-5 text-indigo-600" />
                              <span className="text-sm">{app.city}</span>
                            </div>
                          )}
                        </div>

                        <Separator />

                        <div className="space-y-3 text-sm">
                          {app.internationalExposure && (
                            <div>
                              <p className="text-gray-600">International Campaign Exposure</p>
                              <p className="font-medium">{app.internationalExposure}</p>
                            </div>
                          )}
                          {app.heardFrom && (
                            <div>
                              <p className="text-gray-600">How did you hear about Careflare?</p>
                              <p className="font-medium">{app.heardFrom}</p>
                            </div>
                          )}
                          {app.salaryExpectation && (
                            <div>
                              <p className="text-gray-600">Salary Expectation</p>
                              <p className="font-medium">{app.salaryExpectation}</p>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {app.resumeUrl && (
                            <Button 
                              onClick={() => window.open(`${BACKEND_URL}${app.resumeUrl}`, '_blank')}
                              className="bg-indigo-600 hover:bg-indigo-700"
                            >
                              <FileText className="w-4 h-4 mr-2" />
                              Resume
                            </Button>
                          )}
                          <Button 
                            variant={app.resumeUrl ? "outline" : "default"}
                            onClick={() => window.open(`${BACKEND_URL}${app.voiceNoteUrl}`, '_blank')}
                          >
                            <Mic className="w-4 h-4 mr-2" />
                            Voice Note
                          </Button>
                        </div>

                        {/* Actions based on status */}
                        {(app.status === 'pending' || !app.status) && (
                          <div className="grid grid-cols-2 gap-3 pt-4 border-t">
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="destructive" className="w-full">
                                  <XCircle className="w-4 h-4 mr-2" />
                                  Reject
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Reject Applicant?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    A polite rejection email will be sent to {app.firstName} {app.lastName}.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => sendReviewEmail(app._id, 'reject')}>
                                    Send Rejection Email
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>

                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button className="w-full bg-green-600 hover:bg-green-700">
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Shortlist
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Shortlist Applicant?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    A congratulatory email will be sent to {app.firstName} {app.lastName}.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => sendReviewEmail(app._id, 'shortlist')}>
                                    Send Shortlist Email
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        )}

                        {app.status === 'shortlisted' && (
                          <div className="pt-4 border-t">
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                                  <Calendar className="w-4 h-4 mr-2" />
                                  Send Interview Calendar
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Send Calendar Link?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    A calendar booking link will be sent to {app.firstName} {app.lastName}.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => sendCalendarEmail(app._id)}>
                                    Send Calendar Email
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        )}

                        {/* Delete Button */}
                        <div className="pt-4 border-t">
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Applicant
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Applicant?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will permanently delete {app.firstName} {app.lastName}'s application.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => deleteApplicant(app._id)} className="bg-red-600 hover:bg-red-700">
                                  Delete Permanently
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-sm text-gray-500 pt-4">
                          <Calendar className="w-4 h-4" />
                          Applied on {new Date(app.appliedAt).toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}