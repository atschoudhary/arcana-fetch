import { useState } from "react";
import { BookOpen, Tag, Calendar, Users, ChevronDown, Filter, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { Link } from "react-router-dom";

const LibraryPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  const categories = [
    { id: "all", name: "All Papers", count: 24 },
    { id: "machine-learning", name: "Machine Learning", count: 8 },
    { id: "artificial-intelligence", name: "Artificial Intelligence", count: 6 },
    { id: "data-science", name: "Data Science", count: 5 },
    { id: "computer-vision", name: "Computer Vision", count: 3 },
    { id: "natural-language", name: "Natural Language Processing", count: 2 },
  ];

  const researchPapers = [
    {
      id: "1",
      title: "Deep Learning Approaches for Academic Document Analysis",
      authors: ["Dr. Sarah Johnson", "Prof. Michael Chen", "Dr. Emily Rodriguez"],
      category: "Machine Learning",
      year: 2023,
      venue: "International Conference on Machine Learning",
      citations: 127,
      tags: ["Deep Learning", "Document Analysis", "Neural Networks"],
      abstract: "This paper presents novel deep learning approaches for analyzing academic documents...",
      addedDate: "2024-01-15",
      keyFindings: ["Improved accuracy by 15%", "Faster processing time", "Better section extraction"],
    },
    {
      id: "2",
      title: "Automated Research Paper Categorization Using NLP",
      authors: ["Dr. Alex Thompson", "Dr. Maria Garcia"],
      category: "Natural Language Processing",
      year: 2023,
      venue: "Journal of Natural Language Engineering",
      citations: 89,
      tags: ["NLP", "Classification", "Research Papers"],
      abstract: "We propose an automated system for categorizing research papers using advanced NLP techniques...",
      addedDate: "2024-01-12",
      keyFindings: ["95% accuracy in categorization", "Multi-language support", "Real-time processing"],
    },
    {
      id: "3",
      title: "Computer Vision Applications in Document Processing",
      authors: ["Prof. David Kim", "Dr. Lisa Wang", "Dr. James Brown"],
      category: "Computer Vision",
      year: 2022,
      venue: "IEEE Transactions on Image Processing",
      citations: 156,
      tags: ["Computer Vision", "OCR", "Document Processing"],
      abstract: "This study explores the application of computer vision techniques in document processing workflows...",
      addedDate: "2024-01-10",
      keyFindings: ["Enhanced OCR accuracy", "Layout understanding", "Table extraction"],
    },
    {
      id: "4",
      title: "Data Mining Techniques for Literature Review Automation",
      authors: ["Dr. Jennifer Lee", "Prof. Robert Davis"],
      category: "Data Science",
      year: 2023,
      venue: "Data Mining and Knowledge Discovery",
      citations: 73,
      tags: ["Data Mining", "Literature Review", "Automation"],
      abstract: "We present data mining techniques that can automate the literature review process...",
      addedDate: "2024-01-08",
      keyFindings: ["Automated clustering", "Trend identification", "Gap analysis"],
    },
  ];

  const filteredPapers = researchPapers.filter(paper => {
    const matchesSearch = paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         paper.authors.some(author => author.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         paper.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === "all" || 
                           paper.category.toLowerCase().replace(/\s+/g, '-') === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const PaperCard = ({ paper }: { paper: any }) => (
    <Card className="research-card hover:shadow-lg transition-all duration-300">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg leading-tight pr-4">{paper.title}</CardTitle>
          <Badge variant="outline" className="shrink-0">
            {paper.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="h-4 w-4 mr-2" />
            {paper.authors.join(", ")}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 mr-2" />
            {paper.venue} • {paper.year} • {paper.citations} citations
          </div>
        </div>

        <p className="text-sm text-foreground/80 line-clamp-3">
          {paper.abstract}
        </p>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-1">
            {paper.tags.map((tag: string, index: number) => (
              <Badge key={index} variant="secondary" className="text-xs scholarly-badge">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium">Key Findings:</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              {paper.keyFindings.map((finding: string, index: number) => (
                <li key={index} className="flex items-start">
                  <span className="w-1 h-1 bg-primary rounded-full mt-2 mr-2 shrink-0"></span>
                  {finding}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const PaperListItem = ({ paper }: { paper: any }) => (
    <Card className="research-card">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between">
              <h3 className="font-medium text-lg pr-4">{paper.title}</h3>
              <Badge variant="outline">{paper.category}</Badge>
            </div>
            
            <div className="text-sm text-muted-foreground">
              {paper.authors.join(", ")} • {paper.venue} • {paper.year}
            </div>
            
            <p className="text-sm text-foreground/80 line-clamp-2">
              {paper.abstract}
            </p>
            
            <div className="flex items-center justify-between pt-2">
              <div className="flex flex-wrap gap-1">
                {paper.tags.slice(0, 3).map((tag: string, index: number) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="text-xs text-muted-foreground">
                {paper.citations} citations
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl font-heading font-bold mb-4 bg-gradient-to-r from-primary to-accent-deep bg-clip-text text-transparent">
          Research Library
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Organize, categorize, and manage your research papers in one comprehensive library.
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="research-card mb-8 slide-up">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <Input
                placeholder="Search papers, authors, or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            
            <div className="flex items-center space-x-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name} ({category.count})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Categories Overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8 slide-up">
        {categories.slice(1).map((category) => (
          <Card 
            key={category.id} 
            className={`research-card cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedCategory === category.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedCategory(category.id)}
          >
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{category.count}</div>
              <div className="text-sm text-muted-foreground">{category.name}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Results */}
      <div className="space-y-6 slide-up">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-heading font-semibold">
            {selectedCategory === "all" ? "All Papers" : categories.find(c => c.id === selectedCategory)?.name} 
            <span className="text-muted-foreground ml-2">({filteredPapers.length})</span>
          </h2>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPapers.map((paper) => (
              <PaperCard key={paper.id} paper={paper} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPapers.map((paper) => (
              <PaperListItem key={paper.id} paper={paper} />
            ))}
          </div>
        )}

        {filteredPapers.length === 0 && (
          <EmptyState
            icon={BookOpen}
            title="Your library is waiting"
            description="No papers match the current filters. Reset the search or upload new research to grow your collection."
            actions={
              <>
                <Button onClick={resetFilters}>Reset filters</Button>
                <Button variant="outline" asChild>
                  <Link to="/upload">Upload a paper</Link>
                </Button>
              </>
            }
          />
        )}
      </div>
    </div>
  );
};

export default LibraryPage;