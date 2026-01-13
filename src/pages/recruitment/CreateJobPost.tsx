// src/pages/recruitment/CreateJobPost.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/sonner';

export default function CreateJobPost() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [link, setLink] = useState('');
  const [createdJob, setCreatedJob] = useState<any>(null); // To store job details

  const handleCreate = async () => {
    if (!title.trim() || !description.trim()) {
      toast.error('Please fill both title and description');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('/recruitment/job-posts', { 
        title: title.trim(), 
        description: description.trim() 
      });
      setLink(res.data.formLink);
      setCreatedJob(res.data); // Save full job data
      toast.success('Job post created successfully! Share the link.');
    } catch (err) {
      toast.error('Failed to create job post');
    } finally {
      setLoading(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(`http://localhost:8080${link}`);
    toast.success('Link copied to clipboard!');
  };

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto py-8">
        <h1 className="text-3xl font-bold mb-8">Create New Job Post</h1>

        <Card className="p-6">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Job Title *</Label>
              <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Senior React Developer" />
            </div>

            <div className="space-y-2">
              <Label>Job Description *</Label>
              <Textarea 
                value={description} 
                onChange={e => setDescription(e.target.value)} 
                rows={8} 
                placeholder="Write full job description, responsibilities, requirements, salary (optional), location, etc."
              />
            </div>

            <Button onClick={handleCreate} disabled={loading} className="w-full">
              {loading ? 'Creating...' : 'Create Job & Generate Form Link'}
            </Button>

            {link && createdJob && (
              <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg">
                <p className="font-semibold text-green-800 mb-3">Job Created Successfully!</p>
                <p className="font-medium mb-2">Job Title: {createdJob.title}</p>
                <p className="font-medium mb-4">Shareable Application Link:</p>
                <p className="text-primary break-all mb-4">{`http://localhost:8080${link}`}</p>
                <Button variant="outline" className="w-full" onClick={copyLink}>
                  Copy Link
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}