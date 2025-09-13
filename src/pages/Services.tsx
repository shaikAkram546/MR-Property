import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, TrendingUp, Building, Users, Search, FileText, Calculator, Shield } from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      icon: Home,
      title: "Buying & Selling Assistance",
      description: "Comprehensive support for property buyers and sellers with end-to-end transaction management.",
      features: ["Property Valuation", "Market Analysis", "Negotiation Support", "Legal Documentation"],
      badge: "Popular"
    },
    {
      icon: TrendingUp,
      title: "Property Marketing & Promotions",
      description: "Strategic marketing solutions to maximize property visibility and attract qualified buyers.",
      features: ["Digital Marketing", "Professional Photography", "Virtual Tours", "Social Media Promotion"],
      badge: "Featured"
    },
    {
      icon: Building,
      title: "Land & Commercial Real Estate",
      description: "Specialized services for commercial properties and land transactions with expert guidance.",
      features: ["Commercial Leasing", "Land Development", "Investment Analysis", "Zoning Assistance"],
      badge: "Premium"
    },
    {
      icon: Calculator,
      title: "Investment Consultation",
      description: "Expert advice on real estate investments to help you make informed financial decisions.",
      features: ["ROI Analysis", "Market Trends", "Portfolio Planning", "Risk Assessment"],
      badge: "Expert"
    }
  ];

  const additionalServices = [
    {
      icon: Search,
      title: "Property Search",
      description: "Customized property search based on your specific requirements and budget."
    },
    {
      icon: FileText,
      title: "Documentation Support",
      description: "Complete assistance with legal documentation and registration processes."
    },
    {
      icon: Users,
      title: "Client Relationship Management",
      description: "Dedicated relationship managers for personalized service and support."
    },
    {
      icon: Shield,
      title: "Legal Verification",
      description: "Thorough legal verification of properties to ensure safe transactions."
    }
  ];

  const process = [
    {
      step: "01",
      title: "Initial Consultation",
      description: "We understand your requirements and budget to provide tailored solutions."
    },
    {
      step: "02", 
      title: "Market Research",
      description: "Comprehensive analysis of market trends and property options."
    },
    {
      step: "03",
      title: "Property Selection",
      description: "Curated list of properties matching your criteria and preferences."
    },
    {
      step: "04",
      title: "Transaction Support",
      description: "End-to-end support through negotiation, documentation, and closure."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient section-padding text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-primary-foreground mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
            Turning Your Goals into Real Estate Success
          </p>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            Comprehensive real estate services designed to meet all your property needs with 
            professionalism, expertise, and unwavering commitment to your success.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              Core Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Professional real estate solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <Card key={index} className="property-card relative">
                {service.badge && (
                  <Badge className="absolute top-4 right-4 bg-luxury text-luxury-foreground">
                    {service.badge}
                  </Badge>
                )}
                <CardHeader>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-heading text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    <h4 className="font-semibold text-sm text-primary">Key Features:</h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="btn-primary w-full">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              Additional Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive support services to ensure your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="property-card text-center">
                <CardContent className="p-6">
                  <div className="bg-accent/10 p-4 rounded-full w-fit mx-auto mb-4">
                    <service.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              Our Process
            </h2>
            <p className="text-lg text-muted-foreground">
              A systematic approach to delivering exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto font-heading font-bold text-xl shadow-elegant">
                    {step.step}
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-8"></div>
                  )}
                </div>
                <h3 className="font-heading font-semibold text-lg mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Let us help you achieve your real estate goals with our professional services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Contact Us Today
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              View Properties
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;