"use client";

import { Button } from "@heroui/button";
import { Slider } from "@heroui/slider";
import { Input } from "@heroui/input";
import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

import { FiltersMetadata, RecipeFilters } from "@/types/recipe";
import { SearchIcon } from "@/components/icons";

interface FiltersPanelProps {
  currentFilters: RecipeFilters;
  filtersMetadata?: FiltersMetadata | null;
}

export const FiltersPanel = ({
  currentFilters,
  filtersMetadata,
}: FiltersPanelProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const [subRegions, setSubRegions] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [dietaryStyles, setDietaryStyles] = useState<string[]>([]);

  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedSubregion, setSelectedSubregion] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState<string | null>("");
  const [selectedDiet, setSelectedDiet] = useState<string | null>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [calories, setCalories] = useState<[number, number]>([0, 0]);
  const [protein, setProtein] = useState<[number, number]>([0, 0]);
  const [fat, setFat] = useState<[number, number]>([0, 0]);
  const [carbHyd, setCarbHyd] = useState<[number, number]>([0, 0]);

  useEffect(() => {
    setSelectedRegion(currentFilters.cuisine_group || "");
    setSelectedSubregion(currentFilters.cuisine_subregion || "");
    setSelectedCountry(currentFilters.cuisine_country || "");
    setSelectedDiet(currentFilters.dietary_style || "");
    setSearchQuery(currentFilters.title || "");
    setCalories([
      currentFilters.min_calories || 0,
      currentFilters.max_calories || 0,
    ]);
    setProtein([
      currentFilters.min_protein || 0,
      currentFilters.max_protein || 0,
    ]);
    setFat([currentFilters.min_fat || 0, currentFilters.max_fat || 0]);
    setCarbHyd([currentFilters.min_carb || 0, currentFilters.max_carb || 0]);
  }, [currentFilters]);

  // Load metadata
  useEffect(() => {
    if (filtersMetadata) {
      setDietaryStyles(filtersMetadata.dietary_styles.sort());

      if (selectedRegion && selectedRegion in filtersMetadata.regions) {
        setSubRegions(Object.keys(filtersMetadata.regions[selectedRegion]));
        if (
          selectedSubregion &&
          selectedSubregion in filtersMetadata.regions[selectedRegion]
        ) {
          setCountries(
            filtersMetadata.regions[selectedRegion][selectedSubregion].sort(),
          );
        }
      }
    }
  }, [filtersMetadata, selectedRegion, selectedSubregion]);

  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setSelectedSubregion("");
    setSelectedCountry("");

    if (filtersMetadata && region in filtersMetadata.regions) {
      const subsRegions = Object.keys(filtersMetadata.regions[region]);

      setSubRegions(subsRegions.sort());
      setCountries([]);
    } else {
      setSubRegions([]);
      setCountries([]);
    }
  };

  const handleSubRegionChange = (subregion: string) => {
    setSelectedSubregion(subregion);
    setSelectedCountry("");

    if (
      selectedRegion &&
      filtersMetadata?.regions[selectedRegion]?.[subregion]
    ) {
      setCountries(filtersMetadata.regions[selectedRegion][subregion].sort());
    } else {
      setCountries([]);
    }
  };

  const handleApplyFilters = () => {
    const params = new URLSearchParams();

    if (selectedRegion) params.set("region", selectedRegion);
    if (selectedSubregion) params.set("sub_region", selectedSubregion);
    if (selectedCountry) params.set("country", selectedCountry);
    if (selectedDiet) params.set("dietary_style", selectedDiet);
    if (searchQuery) params.set("q", searchQuery);

    if (calories[0] || calories[1]) {
      params.set("min_calories", String(calories[0]));
      params.set("max_calories", String(calories[1]));
    }
    if (protein[0] || protein[1]) {
      params.set("min_protein", String(protein[0]));
      params.set("max_protein", String(protein[1]));
    }
    if (carbHyd[0] || carbHyd[1]) {
      params.set("min_carb", String(carbHyd[0]));
      params.set("max_carb", String(carbHyd[1]));
    }

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const regions = filtersMetadata
    ? Object.keys(filtersMetadata.regions).sort()
    : [];

  return (
    <section
      className="flex flex-col items-center gap-6 py-8 md:py-10"
      id="search"
    >
      <div className="mt-4 w-full max-w-xl">
        <Input
          aria-label="Search"
          placeholder="Search by title"
          startContent={
            <SearchIcon className="text-base text-default-400 pointer-events-none flex-shrink-0" />
          }
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleApplyFilters();
            }
          }}
        />
      </div>

      <div className="max-w-4xl w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
        <div className="grid lg:grid-cols-3 gap-4">
          <Autocomplete
            label="Select Region"
            placeholder="Any"
            selectedKey={selectedRegion}
            onSelectionChange={(key) => {
              handleRegionChange(key as string);
            }}
          >
            {regions.map((region) => (
              <AutocompleteItem key={region}>{region}</AutocompleteItem>
            ))}
          </Autocomplete>

          <Autocomplete
            label="Select Sub-Region"
            placeholder="Any"
            selectedKey={selectedSubregion}
            onSelectionChange={(key) => {
              handleSubRegionChange(key as string);
            }}
          >
            {subRegions.map((subRregion) => (
              <AutocompleteItem key={subRregion}>{subRregion}</AutocompleteItem>
            ))}
          </Autocomplete>

          <Autocomplete
            label="Select Country"
            placeholder="Any"
            selectedKey={selectedCountry}
            onSelectionChange={(key) => {
              setSelectedCountry(key as string);
            }}
          >
            {countries.map((country) => (
              <AutocompleteItem key={country}>{country}</AutocompleteItem>
            ))}
          </Autocomplete>

          <Autocomplete
            label="Dietary Style"
            placeholder="All"
            selectedKey={selectedDiet}
            onSelectionChange={(key) => {
              setSelectedDiet(key as string);
            }}
          >
            {dietaryStyles.map((style) => (
              <AutocompleteItem key={style}>{style}</AutocompleteItem>
            ))}
          </Autocomplete>

          <Slider
            label="Calories"
            maxValue={50000}
            minValue={0}
            size="sm"
            step={1}
            value={calories}
            onChange={(value) => setCalories(value as [number, number])}
          />

          <Slider
            label="Protein (g)"
            maxValue={50000}
            minValue={0}
            size="sm"
            step={1}
            value={protein}
            onChange={(value) => setProtein(value as [number, number])}
          />

          <Slider
            label="Fat (g)"
            maxValue={50000}
            minValue={0}
            size="sm"
            step={1}
            value={fat}
            onChange={(value) => setFat(value as [number, number])}
          />

          <Slider
            label="Carbohydrates (g)"
            maxValue={50000}
            minValue={0}
            size="sm"
            step={1}
            value={carbHyd}
            onChange={(value) => setCarbHyd(value as [number, number])}
          />

          <div className="col-span-full flex justify-center mt-4">
            <Button onPress={handleApplyFilters}>Search Recipes</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
