// src/pages/recruitment/RecruitmentDashboard.tsx - FINAL REALISTIC VERSION
import { useState, useEffect } from 'react';
import { Users, Briefcase, CheckCircle, XCircle, Clock, Megaphone, ExternalLink, Trash2 } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import axios from 'axios';
import { toast } from '@/components/ui/sonner';
import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
} from "@/components/ui/alert-dialog";

export default function RecruitmentDashboard() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalApplicants: 0,
    pending: 0,
    shortlisted: 0,
    interviewScheduled: 0,
    rejected: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await axios.get('/recruitment/job-posts');
      const fetchedJobs = res.data;

      // Calculate real stats
      let total = 0;
      let pending = 0;
      let shortlisted = 0;
      let interview = 0;
      let rejected = 0;

      // Fetch applications for each job to count accurately
      for (const job of fetchedJobs) {
        try {
          const appRes = await axios.get(`/recruitment/job-posts/${job._id}/applications`);
          const apps = appRes.data;
          job.applicantCount = apps.length;

          apps.forEach((app: any) => {
            total++;
            if (app.status === 'shortlisted') shortlisted++;
            else if (app.status === 'rejected') rejected++;
            else if (app.status === 'interview_scheduled') interview++;
            else pending++; // default pending
          });
        } catch (err) {
          job.applicantCount = 0;
        }
      }

      setJobs(fetchedJobs);
      setStats({
        totalApplicants: total,
        pending,
        shortlisted,
        interviewScheduled: interview,
        rejected
      });
    } catch (err) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteJob = async (jobId: string) => {
    try {
      await axios.delete(`/recruitment/job-posts/${jobId}`);
      toast.success('Job post deleted successfully');
      fetchData(); // Refresh data
    } catch (err) {
      toast.error('Failed to delete job');
    }
  };

  return (
    <MainLayout>
      <div className="space-y-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold">Recruitment Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Track your hiring pipeline with real-time data
            </p>
          </div>

          <Button asChild size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
            <Link to="/dashboard/hr/recruitment/create-job">
              <Megaphone className="mr-2 h-5 w-5" />
              Post New Job
            </Link>
          </Button>
        </div>

        {/* Real Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
              <Users className="w-7 h-7 text-blue-600" />
            </div>
            <p className="text-sm text-muted-foreground">Total Applicants</p>
            <p className="text-3xl font-bold mt-2 text-blue-600">{stats.totalApplicants}</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-7 h-7 text-gray-600" />
            </div>
            <p className="text-sm text-muted-foreground">Pending Review</p>
            <p className="text-3xl font-bold mt-2 text-gray-600">{stats.pending}</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-7 h-7 text-green-600" />
            </div>
            <p className="text-sm text-muted-foreground">Shortlisted</p>
            <p className="text-3xl font-bold mt-2 text-green-600">{stats.shortlisted}</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-7 h-7 text-blue-600" />
            </div>
            <p className="text-sm text-muted-foreground">Interview Scheduled</p>
            <p className="text-3xl font-bold mt-2 text-blue-600">{stats.interviewScheduled}</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-7 h-7 text-red-600" />
            </div>
            <p className="text-sm text-muted-foreground">Rejected</p>
            <p className="text-3xl font-bold mt-2 text-red-600">{stats.rejected}</p>
          </Card>
        </div>

        {/* Active Job Posts with Real Applicant Count */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Active Job Posts</h2>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading jobs...</p>
            </div>
          ) : jobs.length === 0 ? (
            <Card className="p-16 text-center bg-muted/30">
              <p className="text-xl text-muted-foreground">No active job posts yet</p>
              <p className="text-sm mt-3">Click "Post New Job" to create your first opening</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {jobs.map((job: any) => (
                <Card key={job._id} className="hover:shadow-2xl transition-all duration-300 border">
                  <CardHeader className="pb-4 relative">
                    <CardTitle className="text-xl pr-12">{job.title}</CardTitle>
                    <div className="absolute top-0 right-0 mt-1 mr-1">
                      <Badge variant="secondary" className="text-sm">
                        {job.applicantCount || 0} Applicant{job.applicantCount !== 1 ? 's' : ''}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {job.description || 'No description provided.'}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <Button asChild size="sm" variant="outline">
                        <a href={`http://localhost:8080/apply/${job._id}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Share Link
                        </a>
                      </Button>

                      <Button asChild size="sm">
                        <Link to={`/dashboard/hr/recruitment/applications/${job._id}`}>
                          View Applicants
                        </Link>
                      </Button>
                    </div>

                    <div className="flex justify-end pt-4 border-t">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Job Post?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete "{job.title}" and all its applications ({job.applicantCount || 0}).
                              This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => deleteJob(job._id)} className="bg-red-600 hover:bg-red-700">
                              Delete Permanently
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}