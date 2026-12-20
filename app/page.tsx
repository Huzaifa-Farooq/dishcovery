"use client";

import { useState, useEffect } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { ArrowLeftIcon } from "lucide-react";

import {
  BreadcrumbItem,
  Breadcrumbs as HeroBreadcrumbs,
} from "@heroui/breadcrumbs";
import { Suspense } from "react";

import { SearchIcon } from "@/components/icons";
import { SearchResults } from "@/components/SearchResultsPage";
import { getFiltersMetadata } from "@/lib/api";
import { FiltersMetadata, RecipeFilters } from "@/types/recipe";
import { title, subtitle } from "@/components/primitives";
import WorldMap from "@/components/WorldMaps";
import { useRouter } from "next/navigation";


interface BreadcrumbsProps {
  selectedContinent: string | null;
  selectedRegion: string | null;
  selectedCountry: string | null;
  onResetFilters: () => void;
  onContinentClick: (continent: string) => void;
  onRegionClick: (region: string) => void;
}

const Breadcrumbs = ({
  selectedContinent,
  selectedRegion,
  selectedCountry,
  onResetFilters,
  onContinentClick,
  onRegionClick,
}: BreadcrumbsProps) => {
  return (
    <HeroBreadcrumbs>
      <BreadcrumbItem isCurrent={false} onPress={onResetFilters}>
        All Continents
      </BreadcrumbItem>
      {selectedContinent && (
        <BreadcrumbItem
          isCurrent={!selectedRegion && !selectedCountry}
          onPress={() => onContinentClick(selectedContinent)}
        >
          {selectedContinent}
        </BreadcrumbItem>
      )}
      {selectedRegion && (
        <BreadcrumbItem
          isCurrent={!selectedCountry}
          onPress={() => onRegionClick(selectedRegion)}
        >
          {selectedRegion}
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
  onClick,
}: {
  values: string[];
  selectedValue: string | null;
  onClick: (value: string) => void;
}) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl w-full">
      {values.map((value) => (
        <div
          key={value}
          className={`cursor-pointer flex items-center justify-center p-6 rounded-lg shadow-md transition-all duration-300 ${selectedValue === value
              ? "bg-primary-light border-2 border-primary text-primary font-bold"
              : "bg-gray-100 hover:bg-gray-200"
            }`}
          role="button"
          onClick={() => onClick(value)}
        >
          {value}
        </div>
      ))}
    </section>
  );
};

const GreetingCard = () => {
  return (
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
    </section>
  );
}


export default function Home({ slug }: { slug?: string[] }) {
  const router = useRouter();

  const [filtersMetadata, setFiltersMetadata] =
    useState<FiltersMetadata | null>();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedContinent, setSelectedContinent] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(
    null,
  );
  const [currentFilters, setCurrentFilters] = useState<RecipeFilters>({});
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  useEffect(() => {
    getFiltersMetadata().then(setFiltersMetadata);
  }, []);

  // Handle slug from URL
  useEffect(() => {
    if (!filtersMetadata) return;

    const [continent, region, country] = slug || [];
    const filters: RecipeFilters = {};
    const continentIsValid = continent && Object.keys(filtersMetadata.regions).includes(continent);
    const regionIsValid = continentIsValid && region && Object.keys(filtersMetadata.regions[continent]).includes(region);
    const countryIsValid = regionIsValid && country && filtersMetadata.regions[continent][region].includes(country);
    if (continentIsValid) {
      setSelectedContinent(continent);
      filters.continent = continent;
    }
    if (regionIsValid) {
      setSelectedRegion(region);
      filters.region = region;
    }
    if (countryIsValid) {
      setSelectedCountry(country);
      filters.country = country;
    }

    setCurrentFilters(filters);
    updateUrlState();

  }, [slug, filtersMetadata]);

  const updateUrlState = () => {
    console.log(`selected continent is ${selectedContinent}`)
    if (!selectedContinent) {
      window.history.replaceState(null, "", "/");
      return;
    }

    let path = `/recipe/cuisine/${selectedContinent}`;
    if (selectedRegion) path += `/${selectedRegion}`;
    if (selectedCountry) path += `/${selectedCountry}`;

    window.history.pushState(null, "", path);

  }

  useEffect(() => {
    updateUrlState();
  }, [selectedContinent, selectedRegion, selectedCountry, router]);


  const handleSearch = () => {
    setCurrentFilters((prev) => ({ ...prev, recipe_name: searchQuery }));
  };

  const handleLevelSelect = (level: string, value: string) => {
    if (level === "continent") {
      setSelectedContinent(value);
      setSelectedRegion(null);
      setSelectedCountry(null);
      setCurrentFilters({ continent: value });
    }
    else if (level === "region") {
      if (!selectedContinent) return;
      setSelectedRegion(value);
      setSelectedCountry(null);
      setCurrentFilters({
        continent: selectedContinent,
        region: value,
      });
    }
    else if (level === "country") {
      if (!selectedContinent || !selectedRegion) return;
      setSelectedCountry(value);
      setCurrentFilters({
        continent: selectedContinent,
        region: selectedRegion,
        country: value,
      });
    }
  }

  const handleBack = () => {
    setSelectedCountry(null);
    if (selectedRegion) {
      setSelectedRegion(null);
      setCurrentFilters({ continent: selectedContinent! });
    } else if (selectedContinent) {
      setSelectedContinent(null);
      setCurrentFilters({});
    }
  };

  const resetFilters = () => {
    setSelectedContinent(null);
    setSelectedRegion(null);
    setSelectedCountry(null);
    setCurrentFilters({});
  };

  if (!filtersMetadata) {
    return (
      <div className="flex flex-col items-center gap-6 py-8 md:py-10">
        <GreetingCard />
      </div>
    );
  }

  const continents = filtersMetadata
    ? Object.keys(filtersMetadata.regions).sort()
    : [];
  const regions =
    selectedContinent && filtersMetadata
      ? Object.keys(filtersMetadata.regions[selectedContinent])
      : [];
  const countries =
    selectedContinent && selectedRegion && filtersMetadata
      ? filtersMetadata.regions[selectedContinent][selectedRegion]
      : [];

  // Example images (replace with real URLs if available)
  const cardImages: Record<string, string> = {
    Europe: "/images/europe.jpg",
    Asia: "/images/asia.jpg",
    Africa: "/images/africa.jpg",
  };

  return (
    <div className="flex flex-col items-center gap-6 py-8 md:py-10">
      <GreetingCard />
      {/* <WorldMap /> */}
      <section className="flex flex-col items-center gap-4 text-center">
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
        selectedCountry={selectedCountry}
        selectedContinent={selectedContinent}
        selectedRegion={selectedRegion}
        onContinentClick={(continent) => handleLevelSelect("continent", continent)}
        onResetFilters={resetFilters}
        onRegionClick={(region) => handleLevelSelect("region", region)}
      />

      <Suspense fallback={<div>Loading...</div>}>
        <div className="w-full max-w-5xl">
          {/* Back Button */}
          {(selectedContinent || selectedRegion) && (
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

          {/* Continent Cards */}
          {!selectedContinent && (
            <RegionLocationCard
              selectedValue={selectedContinent}
              values={continents}
              onClick={(value) => handleLevelSelect("continent", value)}
            />
          )}

          {/* Region Cards */}
          {selectedContinent && !selectedRegion && (
            <RegionLocationCard
              selectedValue={selectedRegion}
              values={regions}
              onClick={(value) => handleLevelSelect("region", value)}
            />
          )}

          {selectedContinent && selectedRegion && (
            <RegionLocationCard
              selectedValue={selectedCountry}
              values={countries}
              onClick={(value) => handleLevelSelect("country", value)}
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
