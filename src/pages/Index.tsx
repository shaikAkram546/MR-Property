import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PropertySearch from "@/components/PropertySearch";
import { 
  ArrowRight, 
  Star, 
  Users, 
  TrendingUp, 
  Award,
  Home,
  Building,
  Calculator,
  Shield
} from "lucide-react";
import heroImage from "@/assets/hero-cityscape.jpg";
import heroApartment from "@/assets/hero-apartment.jpg";
import heroCommercial from "@/assets/hero-commercial.jpg";
import heroVilla from "@/assets/hero-villa.jpg";
import propertyVilla from "@/assets/property-villa.jpg";
import teamSwathi from "@/assets/team-swathi.jpg";
import teamPanduranga from "@/assets/Images/MR-projects.png";

const Index = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const heroImages = [
    heroImage,
    heroApartment, 
    heroCommercial,
    heroVilla
  ];

  // Auto-rotate background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);
  const stats = [
    { icon: Home, number: "500+", label: "Properties Sold" },
    { icon: Users, number: "1000+", label: "Happy Clients" },
    { icon: TrendingUp, number: "₹500Cr+", label: "Total Sales Value" },
    { icon: Award, number: "10+", label: "Years Experience" }
  ];

  const services = [
    {
      icon: Home,
      title: "Property Buying & Selling",
      description: "Expert assistance for seamless property transactions"
    },
    {
      icon: Building,
      title: "Commercial Real Estate",
      description: "Specialized solutions for commercial property needs"
    },
    {
      icon: Calculator,
      title: "Investment Consultation",
      description: "Strategic advice for profitable real estate investments"
    },
    {
      icon: Shield,
      title: "Legal Verification",
      description: "Complete legal support and documentation assistance"
    }
  ];

  const featuredProperties = [
    {
      id: 1,
      title: "Luxury Villa with Pool",
      price: "₹2.5 Cr",
      location: "Gachibowli",
      type: "Villa",
      image: propertyVilla
    },
    {
      id: 2,
      title: "Premium Apartment",
      price: "₹1.2 Cr", 
      location: "Hitech City",
      type: "Apartment",
      image: propertyVilla
    },
    {
      id: 3,
      title: "Commercial Space",
      price: "₹80 L",
      location: "Banjara Hills",
      type: "Commercial",
      image: propertyVilla
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      text: "MR Property made our dream home a reality. Exceptional service!",
      rating: 5
    },
    {
      name: "Priya Sharma", 
      text: "Professional team with deep market knowledge. Highly recommended!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
 <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">


        {/* Multiple background images with transitions */}
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`hero-background ${index === currentImageIndex ? 'active hero-slide-animation' : ''}`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 hero-main"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-5xl md:text-7xl text-primary-foreground mb-6">
            Master Real Estate
          </h1>
          <p className="text-2xl md:text-3xl text-primary-foreground/90 mb-4">
            Your Trusted Property Partner
          </p>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-3xl mx-auto">
            Mastering Real Estate for Your Future - Professional, Visionary, Trustworthy
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="btn-primary">
              Explore Properties
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button size="lg" className="btn-primary">
              Contact Us
            </Button>
          </div>

         
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="property-card text-center">
                <CardContent className="p-6">
                  <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="font-heading font-bold text-3xl text-primary mb-2">
                    {stat.number}
                  </div>
                  <p className="text-muted-foreground font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Turning Your Goals into Real Estate Success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="property-card">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-xl mb-3">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {service.description}
                      </p>
                      <Button variant="ghost" className="text-primary hover:text-primary-hover p-0">
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="section-padding bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
              Featured Properties
            </h2>
            <p className="text-xl text-muted-foreground">
              Discover premium properties curated just for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {featuredProperties.map((property) => (
              <Card key={property.id} className="property-card group">
                <div className="relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-luxury text-luxury-foreground">
                    Featured
                  </Badge>
                  <div className="absolute bottom-3 right-3">
                    <Badge className="bg-primary text-primary-foreground">
                      {property.type}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-2">
                    {property.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {property.location}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xl text-primary">
                      {property.price}
                    </span>
                    <Button size="sm" className="btn-primary">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" className="btn-primary">
              View All Properties
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
              Meet Our Leadership
            </h2>
            <p className="text-xl text-muted-foreground">
              Experienced professionals dedicated to your success
            </p>
          </div>

           
            <Card className="property-card text-center">
              <CardContent className="p-8">
                <img
                  src={teamPanduranga}
                  alt="Ch. Panduranga"
                  className="w-80 h-70 rounded-full mx-auto mb-6 object-cover shadow-elegant"
                />
                <h1 className="font-heading font-semibold text-xl mb-2">
                  Ch. Panduranga
                </h1>
                <Badge className="mb-4 bg-accent text-accent-foreground">
                  Deputy Director of Marketing
                </Badge>
                <p className="text-muted-foreground">
                  Ensuring exceptional service delivery and customer satisfaction
                </p>
              </CardContent>
            </Card>
          
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-primary-foreground/90">
              Real experiences from satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-primary-foreground/10 border-primary-foreground/20">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <Star key={i} className="h-5 w-5 text-luxury fill-luxury" />
                    ))}
                  </div>
                  <p className="text-primary-foreground/90 mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <p className="font-semibold text-primary-foreground">
                    - {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Read More Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-6">
            Ready to Find Your Dream Property?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let MR Property guide you to the perfect real estate solution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-primary">
              Get Started Today
            </Button>
            <Button size="lg" className="btn-accent">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
