import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Car, 
  Wifi, 
  Shield, 
  Dumbbell, 
  Trees,
  Phone,
  Mail,
  User,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import propertyVilla from "@/assets/property-villa.jpg";

const PropertyDetail = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  // Mock property data
  const property = {
    id: 1,
    title: "Luxury Villa with Swimming Pool",
    price: "₹2.5 Cr",
    type: "Villa",
    location: "Gachibowli, Hyderabad",
    bedrooms: 4,
    bathrooms: 3,
    area: "3200 sq ft",
    parking: 2,
    images: [propertyVilla, propertyVilla, propertyVilla, propertyVilla],
    featured: true,
    description: `Stunning modern villa featuring contemporary architecture with high-end finishes throughout. 
    This exceptional property offers spacious living areas, a gourmet kitchen, and beautiful outdoor spaces 
    including a swimming pool and landscaped garden. Perfect for families seeking luxury and comfort in 
    one of Hyderabad's most prestigious neighborhoods.`,
    features: [
      "Swimming Pool",
      "Landscaped Garden", 
      "Modern Kitchen",
      "Master Suite",
      "Guest Rooms",
      "Parking Space",
      "Security System",
      "Premium Finishes"
    ],
    amenities: [
      { icon: Wifi, name: "High-Speed Internet" },
      { icon: Shield, name: "24/7 Security" },
      { icon: Car, name: "Covered Parking" },
      { icon: Dumbbell, name: "Fitness Center" },
      { icon: Trees, name: "Garden & Landscaping" }
    ],
    coordinates: { lat: 17.4239, lng: 78.3959 }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Inquiry submitted:", inquiryForm);
    // Here you would send the inquiry to your backend
    alert("Thank you for your inquiry! We'll contact you soon.");
    setInquiryForm({ name: "", email: "", phone: "", message: "" });
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Image Gallery */}
        <div className="mb-8">
          <div className="relative">
            <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
              <img
                src={property.images[currentImageIndex]}
                alt={`${property.title} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              
              {property.featured && (
                <Badge className="absolute top-4 left-4 bg-luxury text-luxury-foreground">
                  Featured Property
                </Badge>
              )}

              {/* Navigation Arrows */}
              <Button
                size="icon"
                variant="ghost"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background"
                onClick={prevImage}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background"
                onClick={nextImage}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>

              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-background/80 px-3 py-1 rounded-lg text-sm">
                {currentImageIndex + 1} / {property.images.length}
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex space-x-2 mt-4 overflow-x-auto">
              {property.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentImageIndex ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Property Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card className="property-card">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="font-heading font-bold text-3xl mb-2">{property.title}</h1>
                    <div className="flex items-center text-muted-foreground mb-2">
                      <MapPin className="h-5 w-5 mr-2" />
                      <span className="text-lg">{property.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-3xl text-primary mb-1">{property.price}</div>
                    <Badge className="bg-primary text-primary-foreground">
                      {property.type}
                    </Badge>
                  </div>
                </div>

                {/* Property Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b border-border">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Bed className="h-6 w-6 text-primary" />
                    </div>
                    <div className="font-semibold text-lg">{property.bedrooms}</div>
                    <div className="text-sm text-muted-foreground">Bedrooms</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Bath className="h-6 w-6 text-primary" />
                    </div>
                    <div className="font-semibold text-lg">{property.bathrooms}</div>
                    <div className="text-sm text-muted-foreground">Bathrooms</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Square className="h-6 w-6 text-primary" />
                    </div>
                    <div className="font-semibold text-lg">{property.area}</div>
                    <div className="text-sm text-muted-foreground">Area</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Car className="h-6 w-6 text-primary" />
                    </div>
                    <div className="font-semibold text-lg">{property.parking}</div>
                    <div className="text-sm text-muted-foreground">Parking</div>
                  </div>
                </div>

                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {property.description}
                </p>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="property-card">
              <CardHeader>
                <CardTitle>Property Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card className="property-card">
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <amenity.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span>{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map Section */}
            <Card className="property-card">
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-12 w-12 mx-auto mb-2" />
                    <p>Interactive Map</p>
                    <p className="text-sm">Lat: {property.coordinates.lat}, Lng: {property.coordinates.lng}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Inquiry Form Sidebar */}
          <div className="lg:col-span-1">
            <Card className="property-card sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="h-5 w-5 mr-2" />
                  Request Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm(prev => ({ ...prev, phone: e.target.value }))}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="I'm interested in this property..."
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm(prev => ({ ...prev, message: e.target.value }))}
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="btn-primary w-full">
                    Send Inquiry
                  </Button>
                </form>

                {/* Contact Info */}
                <div className="border-t border-border mt-6 pt-6 space-y-3">
                  <h4 className="font-semibold">Contact Our Team</h4>
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>+91 98765 43210</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>info@mrproperty.com</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <User className="h-4 w-4 text-primary" />
                    <span>Dedicated Property Advisor</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;