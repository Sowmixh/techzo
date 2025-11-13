import { useState, useRef } from 'react';
import { Upload, Image, Video, FileText, CheckCircle, X } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

interface UploadedFile {
  name: string;
  type: string;
  size: number;
  preview?: string;
}

export default function TechnicianUpload() {
  const [selectedJob, setSelectedJob] = useState('');
  const [notes, setNotes] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [uploading, setUploading] = useState(false);
  
  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  const activeJobs = [
    { id: 'SRV-001', customer: 'Alice Johnson', appliance: 'Smart Refrigerator' },
    { id: 'SRV-004', customer: 'Bob Smith', appliance: 'Washing Machine' },
  ];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const newFile: UploadedFile = {
        name: file.name,
        type: type,
        size: file.size,
      };
      
      // Create preview for images
      if (type === 'Photo' && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          newFile.preview = reader.result as string;
          setUploadedFiles([...uploadedFiles, newFile]);
        };
        reader.readAsDataURL(file);
      } else {
        setUploadedFiles([...uploadedFiles, newFile]);
      }
      
      toast.success(`${type} uploaded successfully`, {
        description: `${file.name} (${(file.size / 1024).toFixed(2)} KB)`,
      });
      
      // Reset input
      event.target.value = '';
    }
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(newFiles);
    toast.info('File removed');
  };

  const handleSubmit = async () => {
    if (!selectedJob) {
      toast.error('Please select a job');
      return;
    }

    if (uploadedFiles.length === 0) {
      toast.error('Please upload at least one file');
      return;
    }

    setUploading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Job marked as complete!', {
      description: 'Proof has been uploaded and sent for verification',
    });
    
    setSelectedJob('');
    setNotes('');
    setUploadedFiles([]);
    setUploading(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Upload Proof</h1>
        <p className="text-gray-600">Upload photos/videos and mark jobs as complete</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upload Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="rounded-2xl border-0 shadow-sm p-6 bg-white">
            <h3 className="text-xl text-gray-900 mb-6">Job Details</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="job" className="text-gray-700">Select Job</Label>
                <Select value={selectedJob} onValueChange={setSelectedJob}>
                  <SelectTrigger className="rounded-xl mt-1 bg-white border-gray-200 text-gray-900">
                    <SelectValue placeholder="Choose a job to update" />
                  </SelectTrigger>
                  <SelectContent>
                    {activeJobs.map((job) => (
                      <SelectItem key={job.id} value={job.id}>
                        {job.id} - {job.customer} ({job.appliance})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="notes" className="text-gray-700">Work Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Describe the work completed, parts replaced, and any recommendations..."
                  className="rounded-xl mt-1 bg-white border-gray-200 text-gray-900 placeholder:text-gray-400"
                  rows={6}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
          </Card>

          <Card className="rounded-2xl border-0 shadow-sm p-6 bg-white">
            <h3 className="text-xl text-gray-900 mb-6">Upload Proof</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {/* Photo Upload */}
              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, 'Photo')}
                className="hidden"
              />
              <button
                onClick={() => photoInputRef.current?.click()}
                className="p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#622347] hover:bg-[#E0B4B2]/10 transition-colors text-center"
              >
                <Image className="w-8 h-8 text-[#622347] mx-auto mb-2" />
                <p className="text-gray-900">Upload Photo</p>
                <p className="text-gray-500 text-sm mt-1">JPG, PNG</p>
              </button>

              {/* Video Upload */}
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                onChange={(e) => handleFileChange(e, 'Video')}
                className="hidden"
              />
              <button
                onClick={() => videoInputRef.current?.click()}
                className="p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#622347] hover:bg-[#E0B4B2]/10 transition-colors text-center"
              >
                <Video className="w-8 h-8 text-[#E0B4B2] mx-auto mb-2" />
                <p className="text-gray-900">Upload Video</p>
                <p className="text-gray-500 text-sm mt-1">MP4, MOV</p>
              </button>

              {/* Document Upload */}
              <input
                ref={documentInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => handleFileChange(e, 'Document')}
                className="hidden"
              />
              <button
                onClick={() => documentInputRef.current?.click()}
                className="p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#622347] hover:bg-[#E0B4B2]/10 transition-colors text-center"
              >
                <FileText className="w-8 h-8 text-[#677E8A] mx-auto mb-2" />
                <p className="text-gray-900">Upload Document</p>
                <p className="text-gray-500 text-sm mt-1">PDF, DOC</p>
              </button>
            </div>

            {/* Uploaded Files */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-2">
                <Label className="text-gray-700">Uploaded Files ({uploadedFiles.length})</Label>
                <div className="space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-xl">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-gray-900 truncate">{file.name}</p>
                          <p className="text-gray-500 text-sm">
                            {file.type} • {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveFile(index)}
                        className="text-red-600 hover:bg-red-100 p-1 rounded flex-shrink-0"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>

          <Button
            onClick={handleSubmit}
            disabled={uploading || !selectedJob || uploadedFiles.length === 0}
            className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-600 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                Submitting...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Mark Job as Complete
              </>
            )}
          </Button>
        </div>

        {/* Guidelines */}
        <div className="space-y-6">
          <Card className="rounded-2xl border-0 shadow-sm p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
            <h3 className="text-gray-900 mb-4">📸 Upload Guidelines</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Take clear photos of completed work</li>
              <li>• Include before and after shots</li>
              <li>• Show any parts replaced</li>
              <li>• Ensure good lighting</li>
              <li>• Upload all relevant documentation</li>
            </ul>
          </Card>

          <Card className="rounded-2xl border-0 shadow-sm p-6 bg-gradient-to-br from-green-50 to-emerald-50">
            <h3 className="text-gray-900 mb-4">✅ Work Notes Tips</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Describe issue and solution</li>
              <li>• List parts used/replaced</li>
              <li>• Note any recommendations</li>
              <li>• Mention warranty information</li>
              <li>• Include testing results</li>
            </ul>
          </Card>

          <Card className="rounded-2xl border-0 shadow-sm p-6 bg-white">
            <h3 className="text-gray-900 mb-2">Need Help?</h3>
            <p className="text-gray-600 text-sm mb-4">Contact support if you have any issues with uploading proof</p>
            <Button variant="outline" className="w-full rounded-xl border-gray-300 text-gray-700 hover:bg-gray-50">
              Contact Support
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}