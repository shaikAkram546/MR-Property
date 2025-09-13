import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

const PropertySearch = () => {
  const [searchData, setSearchData] = useState({
    type: "",
    location: "",
    priceRange: "",
    size: ""
  });

  const handleSearch = () => {
    console.log("Search initiated with:", searchData);
    // Here you would implement the actual search functionality
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <h3 className="font-heading font-semibold text-lg mb-4">Find Your Perfect Property</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Property Type */}
        <Select onValueChange={(value) => setSearchData(prev => ({ ...prev, type: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="buy">Buy</SelectItem>
            <SelectItem value="rent">Rent</SelectItem>
            <SelectItem value="commercial">Commercial</SelectItem>
            <SelectItem value="land">Land</SelectItem>
          </SelectContent>
        </Select>

        {/* Location */}
        <Input
          placeholder="Location"
          value={searchData.location}
          onChange={(e) => setSearchData(prev => ({ ...prev, location: e.target.value }))}
        />

        {/* Price Range */}
        <Select onValueChange={(value) => setSearchData(prev => ({ ...prev, priceRange: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0-50">₹0 - ₹50L</SelectItem>
            <SelectItem value="50-100">₹50L - ₹1Cr</SelectItem>
            <SelectItem value="100-200">₹1Cr - ₹2Cr</SelectItem>
            <SelectItem value="200+">₹2Cr+</SelectItem>
          </SelectContent>
        </Select>

        {/* Size */}
        <Select onValueChange={(value) => setSearchData(prev => ({ ...prev, size: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1bhk">1 BHK</SelectItem>
            <SelectItem value="2bhk">2 BHK</SelectItem>
            <SelectItem value="3bhk">3 BHK</SelectItem>
            <SelectItem value="4bhk">4+ BHK</SelectItem>
            <SelectItem value="villa">Villa</SelectItem>
          </SelectContent>
        </Select>

        {/* Search Button */}
        <Button onClick={handleSearch} className="btn-primary w-full">
          <Search className="h-4 w-4 mr-2" />
          Search
        </Button>
      </div>
    </div>
  );
};

export default PropertySearch;