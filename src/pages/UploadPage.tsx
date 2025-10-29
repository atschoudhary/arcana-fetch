import { useRef, useState } from "react";
import { Upload, FileText, AlertCircle, CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/hooks/use-toast";

const UploadPage = () => {
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { toast } = useToast();

  const mockUploadedFiles = [
    {
      id: "1",
      name: "machine-learning-research-2023.pdf",
      size: "2.4 MB",
      status: "processed",
      category: "Machine Learning",
      extractedSections: ["Abstract", "Introduction", "Methodology", "Results", "Conclusion"],
      isDuplicate: false,
    },
    {
      id: "2",
      name: "ai-automation-systems.pdf",
      size: "1.8 MB",
      status: "processing",
      category: null,
      extractedSections: [],
      isDuplicate: false,
    },
    {
      id: "3",
      name: "duplicate-research-paper.pdf",
      size: "3.1 MB",
      status: "duplicate",
      category: null,
      extractedSections: [],
      isDuplicate: true,
    },
  ];

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFiles = (files: FileList) => {
    const validFiles = Array.from(files).filter(file => file.type === "application/pdf");
    
    if (validFiles.length !== files.length) {
      toast({
        title: "Invalid File Type",
        description: "Only PDF files are allowed",
        variant: "destructive",
      });
    }

    if (validFiles.length > 0) {
      simulateUpload(validFiles);
    }
  };

  const simulateUpload = (files: File[]) => {
    setIsProcessing(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setUploadedFiles(mockUploadedFiles);
          toast({
            title: "Upload Complete",
            description: `Successfully uploaded ${files.length} PDF files`,
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
    toast({
      title: "File Removed",
      description: "PDF file has been removed from the system",
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "processing":
        return <div className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />;
      case "duplicate":
        return <AlertCircle className="h-4 w-4 text-orange-600" />;
      default:
        return <FileText className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string, isDuplicate: boolean) => {
    if (isDuplicate) {
      return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Duplicate</Badge>;
    }
    
    switch (status) {
      case "processed":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Processed</Badge>;
      case "processing":
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Processing</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl font-heading font-bold mb-4 bg-gradient-to-r from-primary to-accent-deep bg-clip-text text-transparent">
          Upload Research Papers
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Upload PDF research papers for automated extraction of key sections and categorization.
        </p>
      </div>

      {/* Upload Interface */}
      <Card className="research-card mb-8 slide-up">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Upload className="h-5 w-5 mr-2" />
            PDF Upload
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25 hover:border-primary/50"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">Drop PDF files here</h3>
            <p className="text-muted-foreground mb-4">
              Or click to browse and select files from your computer
            </p>
            <input
              type="file"
              id="file-upload"
              multiple
              accept=".pdf"
              onChange={handleFileInput}
              className="hidden"
              ref={fileInputRef}
            />
            <Button variant="academic" asChild>
              <label htmlFor="file-upload" className="cursor-pointer">
                Browse Files
              </label>
            </Button>
          </div>

          {isProcessing && (
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Uploading and processing...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="w-full" />
            </div>
          )}
        </CardContent>
      </Card>

        {uploadedFiles.length === 0 && !isProcessing && (
          <EmptyState
            icon={Upload}
            title="Upload your first research paper"
            description="Drag and drop PDFs into the dropzone or choose files from your computer to begin automatic processing."
            actions={<Button onClick={openFilePicker}>Browse files</Button>}
          />
        )}

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-6 slide-up">
          <h2 className="text-2xl font-heading font-semibold">
            Uploaded Files ({uploadedFiles.length})
          </h2>

          <div className="space-y-4">
            {uploadedFiles.map((file) => (
              <Card key={file.id} className={`research-card ${file.isDuplicate ? 'border-orange-200 bg-orange-50/50' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      {getStatusIcon(file.status)}
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium">{file.name}</h3>
                          <div className="flex items-center space-x-2">
                            {getStatusBadge(file.status, file.isDuplicate)}
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeFile(file.id)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="text-sm text-muted-foreground">
                          Size: {file.size}
                        </div>

                        {file.category && (
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">Category:</span>
                            <Badge variant="outline">{file.category}</Badge>
                          </div>
                        )}

                        {file.extractedSections.length > 0 && (
                          <div className="space-y-2">
                            <span className="text-sm font-medium">Extracted Sections:</span>
                            <div className="flex flex-wrap gap-2">
                              {file.extractedSections.map((section, index) => (
                                <Badge key={index} variant="secondary" className="scholarly-badge">
                                  {section}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {file.isDuplicate && (
                          <div className="flex items-center space-x-2 text-orange-700 text-sm">
                            <AlertCircle className="h-4 w-4" />
                            <span>This file appears to be a duplicate. Please review before processing.</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadPage;