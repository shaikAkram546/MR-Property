import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Bed, Bath, Square, Heart, Search, Filter } from "lucide-react";
import propertyVilla from "@/assets/property-villa.jpg";

const Properties = () => {
  const [filters, setFilters] = useState({
    search: "",
    type: "",
    priceRange: "",
    location: ""
  });

  // Mock property data
  const properties = [
    {
      id: 1,
      title: "Luxury Villa with Pool",
      price: "₹2.5 Cr",
      type: "Villa",
      location: "Gachibowli, Hyderabad",
      bedrooms: 4,
      bathrooms: 3,
      area: "3200 sq ft",
      image: propertyVilla,
      featured: true,
      description: "Stunning modern villa with swimming pool and landscaped garden"
    },
    {
      id: 2,
      title: "Premium 3BHK Apartment",
      price: "₹1.2 Cr",
      type: "Apartment",
      location: "Hitech City, Hyderabad",
      bedrooms: 3,
      bathrooms: 2,
      area: "1800 sq ft",
      image: propertyVilla,
      featured: false,
      description: "Modern apartment with city views and premium amenities"
    },
    {
      id: 3,
      title: "Commercial Office Space",
      price: "₹80 L",
      type: "Commercial",
      location: "Banjara Hills, Hyderabad",
      bedrooms: 0,
      bathrooms: 2,
      area: "1200 sq ft",
      image: propertyVilla,
      featured: true,
      description: "Prime commercial space in business district"
    },
    {
      id: 4,
      title: "Independent House",
      price: "₹1.8 Cr",
      type: "House",
      location: "Jubilee Hills, Hyderabad",
      bedrooms: 4,
      bathrooms: 3,
      area: "2800 sq ft",
      image: propertyVilla,
      featured: false,
      description: "Spacious independent house with modern amenities"
    },
    {
      id: 5,
      title: "Luxury Penthouse",
      price: "₹3.5 Cr",
      type: "Penthouse",
      location: "Financial District, Hyderabad",
      bedrooms: 4,
      bathrooms: 4,
      area: "4000 sq ft",
      image: propertyVilla,
      featured: true,
      description: "Exclusive penthouse with panoramic city views"
    },
    {
      id: 6,
      title: "Residential Plot",
      price: "₹60 L",
      type: "Land",
      location: "Kompally, Hyderabad",
      bedrooms: 0,
      bathrooms: 0,
      area: "200 sq yards",
      image: propertyVilla,
      featured: false,
      description: "DTCP approved residential plot ready for construction"
    }
  ];

  const filteredProperties = properties.filter(property => {
    return (
      property.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      property.location.toLowerCase().includes(filters.search.toLowerCase())
    ) &&
    (filters.type === "" || filters.type === "all" || property.type === filters.type) &&
    (filters.location === "" || filters.location === "all-locations" || property.location.includes(filters.location));
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient section-padding text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-primary-foreground mb-6">
            Property Listings
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
            Discover Your Perfect Property
          </p>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            Browse our carefully curated collection of premium properties across Hyderabad
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-muted/50 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-lg p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-lg flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filter Properties
              </h3>
              <Badge>{filteredProperties.length} Properties Found</Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search properties..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="pl-10"
                />
              </div>

              <Select onValueChange={(value) => setFilters(prev => ({ ...prev, type: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Apartment">Apartment</SelectItem>
                  <SelectItem value="Villa">Villa</SelectItem>
                  <SelectItem value="House">House</SelectItem>
                  <SelectItem value="Penthouse">Penthouse</SelectItem>
                  <SelectItem value="Commercial">Commercial</SelectItem>
                  <SelectItem value="Land">Land</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setFilters(prev => ({ ...prev, priceRange: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-prices">All Prices</SelectItem>
                  <SelectItem value="0-50">₹0 - ₹50L</SelectItem>
                  <SelectItem value="50-100">₹50L - ₹1Cr</SelectItem>
                  <SelectItem value="100-200">₹1Cr - ₹2Cr</SelectItem>
                  <SelectItem value="200+">₹2Cr+</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setFilters(prev => ({ ...prev, location: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-locations">All Locations</SelectItem>
                  <SelectItem value="Gachibowli">Gachibowli</SelectItem>
                  <SelectItem value="Hitech City">Hitech City</SelectItem>
                  <SelectItem value="Banjara Hills">Banjara Hills</SelectItem>
                  <SelectItem value="Jubilee Hills">Jubilee Hills</SelectItem>
                  <SelectItem value="Financial District">Financial District</SelectItem>
                  <SelectItem value="Kompally">Kompally</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <Card key={property.id} className="property-card group">
                <div className="relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {property.featured && (
                    <Badge className="absolute top-3 left-3 bg-luxury text-luxury-foreground">
                      Featured
                    </Badge>
                  )}
                  
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-3 right-3 bg-background/80 hover:bg-background"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>

                  <div className="absolute bottom-3 left-3">
                    <Badge className="bg-primary text-primary-foreground">
                      {property.type}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-heading font-semibold text-lg">{property.title}</h3>
                    <span className="font-bold text-lg text-primary">{property.price}</span>
                  </div>
                  
                  <div className="flex items-center text-muted-foreground mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{property.location}</span>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4">
                    {property.description}
                  </p>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                    {property.bedrooms > 0 && (
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        <span>{property.bedrooms} Bed</span>
                      </div>
                    )}
                    {property.bathrooms > 0 && (
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        <span>{property.bathrooms} Bath</span>
                      </div>
                    )}
                    <div className="flex items-center">
                      <Square className="h-4 w-4 mr-1" />
                      <span>{property.area}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button className="btn-primary flex-1">
                      View Details
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Contact
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="font-heading font-semibold text-xl mb-2">No Properties Found</h3>
                <p>Try adjusting your filters to see more results</p>
              </div>
              <Button 
                onClick={() => setFilters({ search: "", type: "all", priceRange: "all-prices", location: "all-locations" })}
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">
            Didn't Find What You're Looking For?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Our expert team can help you find the perfect property that matches your requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Contact Our Experts
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Custom Property Search
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Properties;