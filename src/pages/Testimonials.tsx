import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      location: "Gachibowli",
      rating: 5,
      property: "3BHK Villa",
      testimonial: "MR Property made our dream home a reality. Their professional approach and attention to detail throughout the buying process was exceptional. Highly recommended!",
      date: "March 2024"
    },
    {
      id: 2,
      name: "Priya Sharma",
      location: "Hitech City",
      rating: 5,
      property: "2BHK Apartment",
      testimonial: "Outstanding service from start to finish. The team at MR Property guided us through every step and helped us find the perfect apartment within our budget.",
      date: "February 2024"
    },
    {
      id: 3,
      name: "Venkat Reddy", 
      location: "Financial District",
      rating: 5,
      property: "Commercial Space",
      testimonial: "Professional, reliable, and trustworthy. MR Property helped us secure an excellent commercial space for our business. Their market knowledge is impressive.",
      date: "January 2024"
    },
    {
      id: 4,
      name: "Anitha Devi",
      location: "Jubilee Hills",
      rating: 5,
      property: "Independent House",
      testimonial: "The investment consultation provided by MR Property was invaluable. They helped us make an informed decision that has proven to be highly profitable.",
      date: "December 2023"
    },
    {
      id: 5,
      name: "Srinivas Rao",
      location: "Banjara Hills",
      rating: 5,
      property: "Luxury Penthouse",
      testimonial: "Exceptional service quality! The team understood our requirements perfectly and delivered beyond our expectations. Truly masters of real estate.",
      date: "November 2023"
    },
    {
      id: 6,
      name: "Lakshmi Narayana",
      location: "Kondapur",
      rating: 5,
      property: "Residential Plot",
      testimonial: "MR Property's expertise in land transactions is remarkable. They handled all legal formalities seamlessly and ensured a smooth purchase process.",
      date: "October 2023"
    }
  ];

  const stats = [
    { number: "500+", label: "Properties Sold", description: "Successfully completed transactions" },
    { number: "1000+", label: "Happy Clients", description: "Satisfied customers across Hyderabad" },
    { number: "10+", label: "Years Experience", description: "Proven track record in real estate" },
    { number: "95%", label: "Client Satisfaction", description: "Based on customer feedback" }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? 'text-luxury fill-luxury' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient section-padding text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-primary-foreground mb-6">
            Client Testimonials
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
            What Our Clients Say About Us
          </p>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            Real stories from real clients who trusted MR Property with their real estate needs
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="property-card text-center">
                <CardContent className="p-6">
                  <div className="font-heading font-bold text-4xl text-primary mb-2">
                    {stat.number}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{stat.label}</h3>
                  <p className="text-muted-foreground text-sm">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-muted-foreground">
              Hear from our valued clients about their experience with MR Property
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="property-card">
                <CardContent className="p-6">
                  {/* Quote Icon */}
                  <div className="mb-4">
                    <Quote className="h-8 w-8 text-primary opacity-50" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.testimonial}"
                  </p>

                  {/* Property Badge */}
                  <Badge className="mb-4 bg-accent/10 text-accent-foreground border border-accent/20">
                    {testimonial.property}
                  </Badge>

                  {/* Client Info */}
                  <div className="border-t border-border pt-4">
                    <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                    <p className="text-muted-foreground text-sm mb-1">{testimonial.location}</p>
                    <p className="text-muted-foreground text-xs">{testimonial.date}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">
              Why Clients Trust MR Property
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-foreground/10 p-4 rounded-full w-fit mx-auto mb-4">
                <Star className="h-8 w-8 text-luxury" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">
                Excellence in Service
              </h3>
              <p className="text-primary-foreground/80">
                Consistently delivering exceptional service that exceeds client expectations
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-foreground/10 p-4 rounded-full w-fit mx-auto mb-4">
                <Quote className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">
                Transparent Communication
              </h3>
              <p className="text-primary-foreground/80">
                Clear, honest communication throughout every step of the process
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-foreground/10 p-4 rounded-full w-fit mx-auto mb-4">
                <Badge className="h-8 w-8 bg-success text-success-foreground rounded-full flex items-center justify-center p-0">
                  ✓
                </Badge>
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">
                Proven Results
              </h3>
              <p className="text-primary-foreground/80">
                Track record of successful transactions and satisfied clients
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let us help you achieve your real estate goals with the same dedication and professionalism
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Start Your Journey
            </button>
            <button className="btn-accent">
              View Properties
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;