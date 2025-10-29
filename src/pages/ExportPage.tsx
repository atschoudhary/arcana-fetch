import { useRef, useState, type RefObject } from "react";
import { Download, FileSpreadsheet, FileText, Settings, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/hooks/use-toast";

const ExportPage = () => {
  const [selectedFormat, setSelectedFormat] = useState("");
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const formatSectionRef = useRef<HTMLDivElement | null>(null);
  const fieldsSectionRef = useRef<HTMLDivElement | null>(null);
  const { toast } = useToast();

  const exportFormats = [
    {
      id: "csv",
      name: "CSV",
      description: "Comma-separated values for spreadsheet applications",
      icon: FileSpreadsheet,
      extension: ".csv",
    },
    {
      id: "excel",
      name: "Excel",
      description: "Microsoft Excel format with advanced formatting",
      icon: FileSpreadsheet,
      extension: ".xlsx",
    },
    {
      id: "json",
      name: "JSON",
      description: "JavaScript Object Notation for programmatic use",
      icon: FileText,
      extension: ".json",
    },
  ];

  const availableFields = [
    { id: "title", name: "Title", description: "Paper title" },
    { id: "authors", name: "Authors", description: "List of authors" },
    { id: "year", name: "Publication Year", description: "Year of publication" },
    { id: "venue", name: "Venue", description: "Journal or conference name" },
    { id: "category", name: "Category", description: "Research category" },
    { id: "abstract", name: "Abstract", description: "Paper abstract" },
    { id: "citations", name: "Citations", description: "Number of citations" },
    { id: "tags", name: "Tags", description: "Research tags and keywords" },
    { id: "keyFindings", name: "Key Findings", description: "Extracted key findings" },
    { id: "addedDate", name: "Date Added", description: "Date added to library" },
  ];

  const categories = [
    "Machine Learning",
    "Artificial Intelligence",
    "Data Science",
    "Computer Vision",
    "Natural Language Processing",
  ];

  const handleFieldToggle = (fieldId: string) => {
    setSelectedFields(prev =>
      prev.includes(fieldId)
        ? prev.filter(id => id !== fieldId)
        : [...prev, fieldId]
    );
  };

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(cat => cat !== category)
        : [...prev, category]
    );
  };

  const handleExport = async () => {
    if (!selectedFormat) {
      toast({
        title: "Export Error",
        description: "Please select an export format",
        variant: "destructive",
      });
      return;
    }

    if (selectedFields.length === 0) {
      toast({
        title: "Export Error",
        description: "Please select at least one field to export",
        variant: "destructive",
      });
      return;
    }

    setIsExporting(true);

    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
      
      // Create and download a mock file
      const format = exportFormats.find(f => f.id === selectedFormat);
      const fileName = `research-papers-export${format?.extension}`;
      
      toast({
        title: "Export Complete",
        description: `Successfully exported data as ${fileName}`,
      });

      // In a real application, you would generate and download the actual file here
      const blob = new Blob(["Mock export data"], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 3000);
  };

  const stats = {
    totalPapers: 24,
    selectedPapers: selectedCategories.length === 0 ? 24 : selectedCategories.length * 4, // Mock calculation
    estimatedSize: "2.4 MB",
  };

  const needsFormat = !selectedFormat;
  const needsFields = selectedFields.length === 0;
  const emptyStateTitle = needsFormat && needsFields
    ? "Set up your export"
    : needsFormat
      ? "Choose an export format"
      : "Select data fields";

  const emptyStateDescription = needsFormat && needsFields
    ? "Pick a format and choose the data points you want to export before downloading your research library."
    : needsFormat
      ? "Select the file format that works best for your workflow—CSV, Excel, or JSON."
      : "Pick at least one data field to include in the export file.";

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl font-heading font-bold mb-4 bg-gradient-to-r from-primary to-accent-deep bg-clip-text text-transparent">
          Export Research Data
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Export your organized research data in various formats for further analysis and external use.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Export Configuration */}
        <div className="lg:col-span-2 space-y-6">
          {/* Format Selection */}
          <div ref={formatSectionRef}>
            <Card className="research-card slide-up">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Export Format
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {exportFormats.map((format) => (
                    <div
                      key={format.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
                        selectedFormat === format.id
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => setSelectedFormat(format.id)}
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <format.icon className="h-6 w-6 text-primary" />
                        <div>
                          <h3 className="font-medium">{format.name}</h3>
                          <p className="text-xs text-muted-foreground">{format.extension}</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{format.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Field Selection */}
          <div ref={fieldsSectionRef}>
            <Card className="research-card slide-up">
              <CardHeader>
                <CardTitle>Data Fields</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Select fields to include in export:</span>
                    <div className="space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedFields(availableFields.map(f => f.id))}
                      >
                        Select All
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedFields([])}
                      >
                        Clear All
                      </Button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {availableFields.map((field) => (
                      <div
                        key={field.id}
                        className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <Checkbox
                          id={field.id}
                          checked={selectedFields.includes(field.id)}
                          onCheckedChange={() => handleFieldToggle(field.id)}
                        />
                        <div className="flex-1">
                          <label htmlFor={field.id} className="text-sm font-medium cursor-pointer">
                            {field.name}
                          </label>
                          <p className="text-xs text-muted-foreground">{field.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Category Filter */}
          <Card className="research-card slide-up">
            <CardHeader>
              <CardTitle>Filter by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Select specific categories to export, or leave empty to export all papers:
                </p>
                
                <div className="space-y-3">
                  {categories.map((category) => (
                    <div
                      key={category}
                      className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <Checkbox
                        id={category}
                        checked={selectedCategories.includes(category)}
                        onCheckedChange={() => handleCategoryToggle(category)}
                      />
                      <label htmlFor={category} className="text-sm font-medium cursor-pointer flex-1">
                        {category}
                      </label>
                      <Badge variant="secondary" className="scholarly-badge">
                        {Math.floor(Math.random() * 8) + 1} papers
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Export Summary */}
        <div className="space-y-6">
          <Card className="research-card slide-up">
            <CardHeader>
              <CardTitle>Export Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Papers:</span>
                  <span className="font-medium">{stats.totalPapers}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Selected Papers:</span>
                  <span className="font-medium">{stats.selectedPapers}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Selected Fields:</span>
                  <span className="font-medium">{selectedFields.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Estimated Size:</span>
                  <span className="font-medium">{stats.estimatedSize}</span>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button
                  onClick={handleExport}
                  disabled={isExporting || needsFormat || needsFields}
                  className="w-full academic-button"
                  size="lg"
                >
                  {isExporting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Exporting...
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {(needsFormat || needsFields) && (
            <EmptyState
              icon={Download}
              title={emptyStateTitle}
              description={emptyStateDescription}
              actions={
                <>
                  {needsFormat ? <Button onClick={jumpToFormat}>Select format</Button> : null}
                  {needsFields ? (
                    <Button variant={needsFormat ? "outline" : "default"} onClick={jumpToFields}>
                      Choose fields
                    </Button>
                  ) : null}
                </>
              }
            />
          )}

          {selectedFormat && selectedFields.length > 0 && (
            <Card className="research-card border-green-200 bg-green-50/50 slide-up">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 text-green-700">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">Ready to Export</span>
                </div>
                <p className="text-xs text-green-600 mt-1">
                  Your export configuration is complete and ready to download.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExportPage;