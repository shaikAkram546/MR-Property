import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Users, TrendingUp, Award, Eye, Zap } from "lucide-react";
import teamSwathi from "@/assets/team-swathi.jpg";
import teamPanduranga from "@/assets/images/MR-projects.png";

const About = () => {
  const goals = [
    {
      icon: Eye,
      title: "Vision",
      description: "To be the leading real estate company in India, known for innovation and excellence."
    },
    {
      icon: Target,
      title: "Strategy",
      description: "Strategic market analysis and customer-focused approach to deliver exceptional results."
    },
    {
      icon: TrendingUp,
      title: "Measurable Results",
      description: "Data-driven decisions that deliver quantifiable success for our clients."
    },
    {
      icon: Users,
      title: "Team",
      description: "A dedicated team of professionals committed to excellence and client satisfaction."
    },
    {
      icon: Zap,
      title: "Motivation",
      description: "Passionate about transforming real estate dreams into reality."
    },
    {
      icon: Award,
      title: "Goals",
      description: "Continuous improvement and setting new standards in the real estate industry."
    }
  ];

  const values = [
    "Professional Excellence",
    "Visionary Leadership", 
    "Trustworthy Service",
    "Team Collaboration",
    "Goal-Oriented Approach"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient section-padding text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-primary-foreground mb-6">
            About MR Property
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
            Master Real Estate - Your Trusted Property Partner
          </p>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            We are a professional, visionary, and trustworthy real estate company driven by a team-oriented, 
            goal-focused approach to delivering exceptional property services.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              Our Story
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              MR Property was founded with a vision to revolutionize the real estate industry through 
              professional excellence, innovative strategies, and unwavering commitment to our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-heading font-semibold text-2xl mb-6">
                <span className="gradient-text">Mastering Real Estate for Your Future</span>
              </h3>
              <p className="text-muted-foreground mb-6">
                At MR Property, we believe that real estate is more than just buying and selling properties. 
                It's about creating opportunities, building communities, and helping people achieve their dreams.
              </p>
              <p className="text-muted-foreground mb-6">
                Our team of experienced professionals brings together decades of expertise in property 
                marketing, investment consultation, and client relationship management.
              </p>
              
              <div className="mb-6">
                <h4 className="font-semibold text-lg mb-3">Our Core Values</h4>
                <div className="flex flex-wrap gap-2">
                  {values.map((value, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1">
                      {value}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="property-card">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">500+</h4>
                      <p className="text-muted-foreground">Properties Sold</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="property-card">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-accent/10 p-3 rounded-lg">
                      <Users className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">1000+</h4>
                      <p className="text-muted-foreground">Happy Clients</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="property-card">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-success/10 p-3 rounded-lg">
                      <Award className="h-6 w-6 text-success" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">10+</h4>
                      <p className="text-muted-foreground">Years Experience</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* GOALS Framework */}
      <section className="section-padding bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              Our GOALS Framework
            </h2>
            <p className="text-lg text-muted-foreground">
              The foundation of our success lies in our systematic approach to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((goal, index) => (
              <Card key={index} className="property-card">
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto mb-4">
                    <goal.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl mb-3">{goal.title}</h3>
                  <p className="text-muted-foreground">{goal.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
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
    </div>
  );
};

export default About;