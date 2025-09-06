"use client";

import { useState, useEffect } from "react";
import { Input } from "@heroui/input";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { ArrowLeftIcon } from "lucide-react";

import { SearchIcon } from "@/components/icons";
import { SearchResults } from "@/components/SearchResultsPage";
import { getFiltersMetadata } from "@/lib/api";
import { FiltersMetadata, RecipeFilters } from "@/types/recipe";
import { title, subtitle } from "@/components/primitives";

// import at the top

import WorldMap from "@/components/WorldMaps";

export default function Home() {
  const [filtersMetadata, setFiltersMetadata] =
    useState<FiltersMetadata | null>();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedSubRegion, setSelectedSubRegion] = useState<string | null>(
    null,
  );
  const [currentFilters, setCurrentFilters] = useState<RecipeFilters>({});

  useEffect(() => {
    getFiltersMetadata().then(setFiltersMetadata);
  }, []);

  const handleSearch = () => {
    setCurrentFilters((prev) => ({ ...prev, title: searchQuery }));
  };

  const handleGroupClick = (group: string) => {
    setSelectedGroup(group);
    setSelectedSubRegion(null);
    setCurrentFilters({ cuisine_group: group });
  };

  const handleSubRegionClick = (subregion: string) => {
    if (!selectedGroup) return;
    setSelectedSubRegion(subregion);
    setCurrentFilters({
      cuisine_group: selectedGroup,
      cuisine_subregion: subregion,
    });
  };

  const handleCountryClick = (country: string) => {
    if (!selectedGroup || !selectedSubRegion) return;
    setCurrentFilters({
      cuisine_group: selectedGroup,
      cuisine_subregion: selectedSubRegion,
      cuisine_country: country,
    });
  };

  const handleBack = () => {
    if (selectedSubRegion) {
      setSelectedSubRegion(null);
      setCurrentFilters({ cuisine_group: selectedGroup! });
    } else if (selectedGroup) {
      setSelectedGroup(null);
      setCurrentFilters({});
    }
  };

  const groups = filtersMetadata
    ? Object.keys(filtersMetadata.regions).sort()
    : [];
  const subRegions =
    selectedGroup && filtersMetadata
      ? Object.keys(filtersMetadata.regions[selectedGroup])
      : [];
  const countries =
    selectedGroup && selectedSubRegion && filtersMetadata
      ? filtersMetadata.regions[selectedGroup][selectedSubRegion]
      : [];

  // Example images (replace with real URLs if available)
  const cardImages: Record<string, string> = {
    Europe: "/images/europe.jpg",
    Asia: "/images/asia.jpg",
    Africa: "/images/africa.jpg",
  };

  return (
    <div className="flex flex-col items-center gap-6 py-8 md:py-10">
      {/* Hero Section */}
      <section className="flex flex-col items-center gap-4 text-center">
        <div className="inline-block max-w-xl">
          <span className={title()}>Discover&nbsp;</span>
          <span className={title({ color: "violet" })}>flavors&nbsp;</span>
          <br />
          <span className={title()}>from every corner of the world.</span>
          <div className={subtitle({ class: "mt-4" })}>
            Search, explore, and cook recipes by country, region, or dietary
            style.
          </div>
        </div>

        <WorldMap />

        <div className="mt-4 w-full max-w-xl">
          <Input
            placeholder="Search recipes..."
            startContent={<SearchIcon />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
      </section>

      {/* Back Button */}
      {(selectedGroup || selectedSubRegion) && (
        <div className="w-full max-w-5xl flex mb-2">
          <Button
            size="sm"
            startContent={<ArrowLeftIcon />}
            variant="solid"
            onPress={handleBack}
          >
            Back
          </Button>
        </div>
      )}

      {/* Group Cards */}
      {!selectedGroup && (
        <section className="gap-2 grid grid-cols-2 sm:grid-cols-4">
          {groups.map((group) => (
            <Card
              key={group}
              isPressable
              className="cursor-pointer hover:shadow-lg relative py-2"
              onPress={() => handleGroupClick(group)}
            >
              <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
                <h4 className="font-bold text-large">{group}</h4>
              </CardHeader>
              <CardBody className="overflow-visible py-2">
                {/* <Image
                  src={"https://cdn.britannica.com/46/3346-050-DE92F66A/flag-symbolism-Pakistan-design-Islamic.jpg"}
                  alt={group} className="w-full object-cover h-[140px]" /> */}
              </CardBody>
            </Card>
          ))}
        </section>
      )}

      {/* Sub-Region Cards */}
      {selectedGroup && !selectedSubRegion && (
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl w-full">
          {subRegions.map((sub) => (
            <Card
              key={sub}
              isPressable
              className="cursor-pointer hover:shadow-lg p-4"
              onPress={() => handleSubRegionClick(sub)}
            >
              {sub}
            </Card>
          ))}
        </section>
      )}

      {/* Country Cards */}
      {selectedGroup && selectedSubRegion && (
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl w-full">
          {countries.map((country) => (
            <Card
              key={country}
              isPressable
              className="cursor-pointer hover:shadow-lg p-4"
              onPress={() => handleCountryClick(country)}
            >
              {country}
            </Card>
          ))}
        </section>
      )}

      {/* Search Results */}
      {currentFilters && Object.keys(currentFilters).length > 0 && (
        <section className="w-full mt-8">
          <SearchResults filters={currentFilters} />
        </section>
      )}
    </div>
  );
}
