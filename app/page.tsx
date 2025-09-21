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
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedSubRegion, setSelectedSubRegion] = useState<string | null>(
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

    const [group, subregion, country] = slug || [];
    const filters: RecipeFilters = {};
    const group_is_valid = group && Object.keys(filtersMetadata.regions).includes(group);
    const subregion_is_valid = group_is_valid && subregion && Object.keys(filtersMetadata.regions[group]).includes(subregion);
    const country_is_valid = subregion_is_valid && country && filtersMetadata.regions[group][subregion].includes(country);
    if (group_is_valid) {
      setSelectedGroup(group);
      filters.cuisine_group = group;
    }
    if (subregion_is_valid) {
      setSelectedSubRegion(subregion);
      filters.cuisine_subregion = subregion;
    }
    if (country_is_valid) {
      setSelectedCountry(country);
      filters.cuisine_country = country;
    }

    setCurrentFilters(filters);
    updateUrlState();

  }, [slug, filtersMetadata]);

  const updateUrlState = () => {
    console.log(`selected group is ${selectedGroup}`)
    if (!selectedGroup) {
      window.history.replaceState(null, "", "/");
      return;
    }

    let path = `/recipe/cuisine/${selectedGroup}`;
    if (selectedSubRegion) path += `/${selectedSubRegion}`;
    if (selectedCountry) path += `/${selectedCountry}`;

    window.history.pushState(null, "", path);

  }

  useEffect(() => {
    updateUrlState();
  }, [selectedGroup, selectedSubRegion, selectedCountry, router]);


  const handleSearch = () => {
    setCurrentFilters((prev) => ({ ...prev, title: searchQuery }));
  };

  const handleLevelSelect = (level: string, value: string) => {
    if (level === "group") {
      setSelectedGroup(value);
      setSelectedSubRegion(null);
      setSelectedCountry(null);
      setCurrentFilters({ cuisine_group: value });
    }
    else if (level === "subregion") {
      if (!selectedGroup) return;
      setSelectedSubRegion(value);
      setSelectedCountry(null);
      setCurrentFilters({
        cuisine_group: selectedGroup,
        cuisine_subregion: value,
      });
    }
    else if (level === "country") {
      if (!selectedGroup || !selectedSubRegion) return;
      setSelectedCountry(value);
      setCurrentFilters({
        cuisine_group: selectedGroup,
        cuisine_subregion: selectedSubRegion,
        cuisine_country: value,
      });
    }
  }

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

  if (!filtersMetadata) {
    return (
      <div className="flex flex-col items-center gap-6 py-8 md:py-10">
        <GreetingCard />
      </div>
    );
  }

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
        selectedGroup={selectedGroup}
        selectedSubRegion={selectedSubRegion}
        onGroupClick={(group) => handleLevelSelect("group", group)}
        onResetFilters={resetFilters}
        onSubRegionClick={(subregion) => handleLevelSelect("subregion", subregion)}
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
              selectedValue={selectedGroup}
              values={groups}
              onClick={(value) => handleLevelSelect("group", value)}
            />
          )}

          {/* Sub-Region Cards */}
          {selectedGroup && !selectedSubRegion && (
            <RegionLocationCard
              selectedValue={selectedSubRegion}
              values={subRegions}
              onClick={(value) => handleLevelSelect("subregion", value)}
            />
          )}

          {selectedGroup && selectedSubRegion && (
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
