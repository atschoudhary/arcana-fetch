import { useRef, useState } from "react";
import { Search, Database, Filter, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/hooks/use-toast";

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLibraries, setSelectedLibraries] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedResults, setSelectedResults] = useState<string[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const { toast } = useToast();

  const digitalLibraries = [
    { id: "google-scholar", name: "Google Scholar", papers: "45M+" },
    { id: "ieee", name: "IEEE Xplore", papers: "5M+" },
    { id: "acm", name: "ACM Digital Library", papers: "600K+" },
    { id: "sciencedirect", name: "ScienceDirect", papers: "16M+" },
    { id: "pubmed", name: "PubMed", papers: "34M+" },
  ];

  const mockResults = [
    {
      id: "1",
      title: "Machine Learning Applications in Academic Research Analysis",
      authors: "Smith, J., Johnson, A., & Brown, R.",
      year: "2023",
      venue: "Journal of Computer Science",
      citations: 45,
      abstract: "This paper explores the application of machine learning techniques in analyzing academic research papers...",
      isDuplicate: false,
    },
    {
      id: "2",
      title: "Automated Information Extraction from Scientific Documents",
      authors: "Davis, M., Wilson, K., & Taylor, L.",
      year: "2023",
      venue: "Conference on Information Systems",
      citations: 23,
      abstract: "We present a novel approach for automatically extracting key information from scientific documents...",
      isDuplicate: true,
    },
    {
      id: "3",
      title: "Digital Libraries and Research Paper Management Systems",
      authors: "Anderson, P., Clark, S., & Miller, D.",
      year: "2022",
      venue: "Digital Library Journal",
      citations: 78,
      abstract: "This study examines the current state of digital libraries and their role in research paper management...",
      isDuplicate: false,
    },
  ];

  const handleLibraryToggle = (libraryId: string) => {
    setSelectedLibraries(prev =>
      prev.includes(libraryId)
        ? prev.filter(id => id !== libraryId)
        : [...prev, libraryId]
    );
  };

  const focusSearchInput = () => {
    searchInputRef.current?.focus();
  };

  const handleSelectAllLibraries = () => {
    setSelectedLibraries(digitalLibraries.map((library) => library.id));
  };

  const resetSearchState = () => {
    setSearchQuery("");
    setSelectedLibraries([]);
    setSelectedResults([]);
    setSearchResults([]);
    setHasSearched(false);
    focusSearchInput();
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Error",
        description: "Please enter search keywords",
        variant: "destructive",
      });
      return;
    }

    if (selectedLibraries.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one digital library",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    
    // Simulate API call
    setTimeout(() => {
      setSearchResults(mockResults);
      setIsLoading(false);
      toast({
        title: "Search Completed",
        description: `Found ${mockResults.length} research papers`,
      });
    }, 2000);
  };

  const handleRemoveDuplicates = () => {
    const uniqueResults = searchResults.filter(result => !result.isDuplicate);
    setSearchResults(uniqueResults);
    toast({
      title: "Duplicates Removed",
      description: "Duplicate papers have been filtered out",
    });
  };

  const handleResultToggle = (resultId: string) => {
    setSelectedResults(prev =>
      prev.includes(resultId)
        ? prev.filter(id => id !== resultId)
        : [...prev, resultId]
    );
  };

  const handleRemoveSelected = () => {
    const filteredResults = searchResults.filter(result => !selectedResults.includes(result.id));
    setSearchResults(filteredResults);
    setSelectedResults([]);
    toast({
      title: "Results Removed",
      description: `Removed ${selectedResults.length} selected papers`,
    });
  };

  const renderEmptyState = () => {
    if (isLoading) {
      return null;
    }

    if (!hasSearched) {
      return (
        <EmptyState
          icon={Search}
          title="Search across digital libraries"
          description="Run your first multi-source search to see curated research papers in this space. Add your keywords and choose one or more libraries to begin."
          actions={
            <>
              <Button onClick={focusSearchInput}>Add keywords</Button>
              <Button variant="outline" onClick={handleSelectAllLibraries}>
                Select all libraries
              </Button>
            </>
          }
        />
      );
    }

    return (
      <EmptyState
        icon={AlertCircle}
        title="No papers match your filters"
        description="Try broadening your keywords or re-enabling a few libraries to discover relevant literature."
        actions={
          <>
            <Button onClick={focusSearchInput}>Adjust search</Button>
            <Button variant="outline" onClick={resetSearchState}>
              Clear filters
            </Button>
          </>
        }
      />
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl font-heading font-bold mb-4 bg-gradient-to-r from-primary to-accent-deep bg-clip-text text-transparent">
          Search Research Papers
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover and analyze research papers from multiple digital libraries with our automated search system.
        </p>
      </div>

      {/* Search Interface */}
      <Card className="research-card mb-8 slide-up">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Search className="h-5 w-5 mr-2" />
            Search Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Search Keywords</label>
            <Input
              placeholder="Enter keywords, topics, or authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
              ref={searchInputRef}
            />
          </div>

          {/* Digital Libraries Selection */}
          <div className="space-y-4">
            <label className="text-sm font-medium flex items-center">
              <Database className="h-4 w-4 mr-2" />
              Select Digital Libraries
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {digitalLibraries.map((library) => (
                <div
                  key={library.id}
                  className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <Checkbox
                    id={library.id}
                    checked={selectedLibraries.includes(library.id)}
                    onCheckedChange={() => handleLibraryToggle(library.id)}
                  />
                  <div className="flex-1">
                    <label htmlFor={library.id} className="text-sm font-medium cursor-pointer">
                      {library.name}
                    </label>
                    <p className="text-xs text-muted-foreground">{library.papers} papers</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            onClick={handleSearch}
            disabled={isLoading}
            className="w-full academic-button"
            size="lg"
          >
            {isLoading ? "Searching..." : "Search Research Papers"}
          </Button>
        </CardContent>
      </Card>

      {searchResults.length === 0 && renderEmptyState()}

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="space-y-6 slide-up">
          {/* Results Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-heading font-semibold">
              Search Results ({searchResults.length} papers)
            </h2>
            <div className="flex items-center space-x-2">
              {selectedResults.length > 0 && (
                <Button
                  onClick={handleRemoveSelected}
                  variant="destructive"
                  size="sm"
                >
                  <X className="h-4 w-4 mr-2" />
                  Remove Selected ({selectedResults.length})
                </Button>
              )}
              <Button
                onClick={handleRemoveDuplicates}
                variant="outline"
                size="sm"
              >
                <Filter className="h-4 w-4 mr-2" />
                Remove Duplicates
              </Button>
            </div>
          </div>

          {/* Results List */}
          <div className="space-y-4">
            {searchResults.map((result) => (
              <Card key={result.id} className={`research-card ${result.isDuplicate ? 'border-orange-200 bg-orange-50/50' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Checkbox
                      checked={selectedResults.includes(result.id)}
                      onCheckedChange={() => handleResultToggle(result.id)}
                    />
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <h3 className="text-lg font-medium text-primary hover:text-primary/80 cursor-pointer">
                          {result.title}
                        </h3>
                        {result.isDuplicate && (
                          <Badge variant="secondary" className="ml-2">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Duplicate
                          </Badge>
                        )}
                      </div>
                      
                      <div className="text-sm text-muted-foreground">
                        <p className="mb-1">{result.authors}</p>
                        <p>{result.venue} • {result.year} • {result.citations} citations</p>
                      </div>
                      
                      <p className="text-sm text-foreground/80 line-clamp-2">
                        {result.abstract}
                      </p>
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

export default SearchPage;