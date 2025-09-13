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
import { BreadcrumbItem, Breadcrumbs as HeroBreadcrumbs } from "@heroui/breadcrumbs";
import WorldMap from "@/components/WorldMaps";
import { Suspense } from "react";


interface BreadcrumbsProps {
  selectedGroup: string | null;
  selectedSubRegion: string | null;
  selectedCountry: string | null;
  onResetFilters: () => void;
  onGroupClick: (group: string) => void;
  onSubRegionClick: (subregion: string) => void;
}

const Breadcrumbs = ({
  selectedGroup,
  selectedSubRegion,
  selectedCountry,
  onResetFilters,
  onGroupClick,
  onSubRegionClick,
}: BreadcrumbsProps) => {
  return (
    <HeroBreadcrumbs>
      <BreadcrumbItem isCurrent={false} onPress={onResetFilters}>
        All Groups
      </BreadcrumbItem>
      {selectedGroup && (
        <BreadcrumbItem
          isCurrent={!selectedSubRegion && !selectedCountry}
          onPress={() => onGroupClick(selectedGroup)}
        >
          {selectedGroup}
        </BreadcrumbItem>
      )}
      {selectedSubRegion && (
        <BreadcrumbItem
          isCurrent={!selectedCountry}
          onPress={() => onSubRegionClick(selectedSubRegion)}
        >
          {selectedSubRegion}
        </BreadcrumbItem>
      )}
      {selectedCountry && (
        <BreadcrumbItem isCurrent={true}>{selectedCountry}</BreadcrumbItem>
      )}
    </HeroBreadcrumbs>
  );
};


const RegionLocationCard = ({
  values,
  selectedValue,
  onClick
}: { values: string[], selectedValue: string | null, onClick: (value: string) => void }
) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl w-full">
      {values.map((value) => (
        <div
          key={value}
          className={`cursor-pointer flex items-center justify-center p-6 rounded-lg shadow-md transition-all duration-300 ${selectedValue === value
            ? "bg-primary-light border-2 border-primary text-primary font-bold"
            : "bg-gray-100 hover:bg-gray-200"
            }`}
          onClick={() => onClick(value)}
        >
          {value}
        </div>
      ))}
    </section>
  );
}


export default function Home() {
  const [filtersMetadata, setFiltersMetadata] = useState<FiltersMetadata | null>();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedSubRegion, setSelectedSubRegion] = useState<string | null>(
    null,
  );
  const [currentFilters, setCurrentFilters] = useState<RecipeFilters>({});
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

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
    setSelectedCountry(country);
  };

  const handleBack = () => {
    setSelectedCountry(null);
    if (selectedSubRegion) {
      setSelectedSubRegion(null);
      setCurrentFilters({ cuisine_group: selectedGroup! });
    } else if (selectedGroup) {
      setSelectedGroup(null);
      setCurrentFilters({});
    }
  };

  const resetFilters = () => {
    setSelectedGroup(null);
    setSelectedSubRegion(null);
    setSelectedCountry(null);
    setCurrentFilters({});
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

      <Breadcrumbs
        selectedGroup={selectedGroup}
        selectedSubRegion={selectedSubRegion}
        selectedCountry={selectedCountry}
        onResetFilters={resetFilters}
        onGroupClick={(group) => handleGroupClick(group)}
        onSubRegionClick={(subregion) => handleSubRegionClick(subregion)}
      />

      <Suspense fallback={<div>Loading...</div>}>
        <div className="w-full max-w-5xl">
          {/* Back Button */}
          {(selectedGroup || selectedSubRegion) && (
            <div className="flex mb-2">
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
            <RegionLocationCard
              values={groups}
              selectedValue={selectedGroup}
              onClick={handleGroupClick}
            />
          )}

          {/* Sub-Region Cards */}
          {selectedGroup && !selectedSubRegion && (
            <RegionLocationCard
              values={subRegions}
              selectedValue={selectedSubRegion}
              onClick={handleSubRegionClick}
            />
          )}

          {selectedGroup && selectedSubRegion && (
            <RegionLocationCard
              values={countries}
              selectedValue={selectedCountry}
              onClick={handleCountryClick}
            />
          )}
        </div>
      </Suspense>

      {/* Search Results */}
      {currentFilters && Object.keys(currentFilters).length > 0 && (
        <section className="w-full mt-8">
          <SearchResults filters={currentFilters} />
        </section>
      )}
    </div>
  );
}
