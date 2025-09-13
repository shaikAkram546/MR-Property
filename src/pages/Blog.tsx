import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight, TrendingUp, Home, Calculator } from "lucide-react";

const Blog = () => {
  const featuredPost = {
    id: 1,
    title: "Hyderabad Real Estate Market Trends 2024: What Buyers Need to Know",
    excerpt: "Comprehensive analysis of the current real estate market in Hyderabad, including price trends, emerging areas, and investment opportunities for smart buyers.",
    author: "Smt. Arigela Swathi",
    date: "March 15, 2024",
    category: "Market Insights",
    readTime: "8 min read",
    image: "/placeholder-blog.jpg",
    featured: true
  };

  const blogPosts = [
    {
      id: 2,
      title: "Top 10 Tips for First-Time Home Buyers in India",
      excerpt: "Essential guidance for first-time buyers navigating the Indian real estate market, from documentation to financing options.",
      author: "Ch. Panduranga",
      date: "March 12, 2024",
      category: "Buying Guide",
      readTime: "6 min read",
      image: "/placeholder-blog.jpg"
    },
    {
      id: 3,
      title: "Investment Opportunities in Gachibowli: A Complete Analysis",
      excerpt: "Why Gachibowli continues to be a hotspot for real estate investment and what investors should consider.",
      author: "MR Property Team",
      date: "March 10, 2024",
      category: "Investment",
      readTime: "10 min read",
      image: "/placeholder-blog.jpg"
    },
    {
      id: 4,
      title: "Understanding Property Documentation: A Complete Checklist",
      excerpt: "Everything you need to know about property documents, legal verification, and ensuring a secure transaction.",
      author: "Legal Team",
      date: "March 8, 2024",
      category: "Legal Guide",
      readTime: "7 min read",
      image: "/placeholder-blog.jpg"
    },
    {
      id: 5,
      title: "Home Loan Guide: Getting the Best Interest Rates in 2024",
      excerpt: "Comprehensive guide to securing the best home loan deals, including tips for improving your credit score.",
      author: "Finance Advisor",
      date: "March 5, 2024",
      category: "Finance",
      readTime: "9 min read",
      image: "/placeholder-blog.jpg"
    },
    {
      id: 6,
      title: "Luxury vs. Affordable Housing: Making the Right Choice",
      excerpt: "Factors to consider when choosing between luxury and affordable housing options in Hyderabad.",
      author: "Smt. Arigela Swathi",
      date: "March 3, 2024",
      category: "Market Insights",
      readTime: "5 min read",
      image: "/placeholder-blog.jpg"
    }
  ];

  const categories = [
    { name: "Market Insights", count: 12, icon: TrendingUp },
    { name: "Buying Guide", count: 8, icon: Home },
    { name: "Investment", count: 6, icon: Calculator },
    { name: "Legal Guide", count: 5, icon: User },
    { name: "Finance", count: 4, icon: Calculator }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient section-padding text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-primary-foreground mb-6">
            Real Estate Blog
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
            Market Insights, Tips & Expert Advice
          </p>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            Stay informed with the latest real estate trends, buying guides, and expert insights from the MR Property team
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <div className="mb-12">
              <Badge className="mb-4 bg-luxury text-luxury-foreground">
                Featured Article
              </Badge>
              <Card className="property-card">
                <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                  <Home className="h-16 w-16 text-muted-foreground" />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                    <Badge variant="secondary">{featuredPost.category}</Badge>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <span>{featuredPost.readTime}</span>
                  </div>
                  
                  <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
                    {featuredPost.title}
                  </h2>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  
                  <Button className="btn-primary">
                    Read Full Article
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Blog Posts Grid */}
            <div className="mb-8">
              <h2 className="font-heading font-bold text-2xl mb-6">Latest Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogPosts.map((post) => (
                  <Card key={post.id} className="property-card group">
                    <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                      <TrendingUp className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 text-sm text-muted-foreground mb-3">
                        <Badge variant="outline">{post.category}</Badge>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      
                      <h3 className="font-heading font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <User className="h-3 w-3" />
                          <span>{post.author}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                        
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary-hover">
                          Read More
                          <ArrowRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Categories */}
            <Card className="property-card">
              <CardHeader>
                <h3 className="font-heading font-semibold text-lg">Categories</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {categories.map((category, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <category.icon className="h-4 w-4 text-primary" />
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <Badge variant="secondary">{category.count}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="property-card">
              <CardHeader>
                <h3 className="font-heading font-semibold text-lg">Stay Updated</h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Subscribe to our newsletter for the latest real estate insights and market updates.
                </p>
                <div className="space-y-3">
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                  />
                  <Button className="btn-primary w-full">
                    Subscribe
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Popular Posts */}
            <Card className="property-card">
              <CardHeader>
                <h3 className="font-heading font-semibold text-lg">Popular Posts</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                {blogPosts.slice(0, 3).map((post) => (
                  <div key={post.id} className="flex space-x-3 pb-4 border-b border-border last:border-b-0 last:pb-0">
                    <div className="w-16 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm line-clamp-2 mb-1 hover:text-primary transition-colors cursor-pointer">
                        {post.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="property-card bg-primary text-primary-foreground">
              <CardContent className="p-6 text-center">
                <h3 className="font-heading font-semibold text-lg mb-3">
                  Need Expert Advice?
                </h3>
                <p className="text-primary-foreground/80 text-sm mb-4">
                  Get personalized real estate consultation from our experts
                </p>
                <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 w-full">
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;