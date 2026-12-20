"use client";

import { Button } from "@heroui/button";
import { Slider } from "@heroui/slider";
import { Input } from "@heroui/input";
import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

import { FiltersMetadata, RecipeFilters, SortField, SORT_OPTIONS } from "@/types/recipe";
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

  const [regions, setRegions] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [dietaryStyles, setDietaryStyles] = useState<string[]>([]);

  const [selectedContinent, setSelectedContinent] = useState<string>("");
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState<string | null>("");
  const [selectedDiet, setSelectedDiet] = useState<string | null>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [calories, setCalories] = useState<[number, number]>([0, 0]);
  const [protein, setProtein] = useState<[number, number]>([0, 0]);
  const [fat, setFat] = useState<[number, number]>([0, 0]);
  const [carbHyd, setCarbHyd] = useState<[number, number]>([0, 0]);
  const TIME_MAX = 240;
  const [cookingTime, setCookingTime] = useState<[number, number]>([0, TIME_MAX]);
  const [prepTime, setPrepTime] = useState<[number, number]>([0, TIME_MAX]);
  const [sortBy, setSortBy] = useState<SortField | "">("");
  const [descending, setDescending] = useState<boolean>(false);


  useEffect(() => {
    setSelectedContinent(currentFilters.continent || "");
    setSelectedRegion(currentFilters.region || "");
    setSelectedCountry(currentFilters.country || "");
    setSelectedDiet(currentFilters.dietary_style || "");
    setSearchQuery(currentFilters.recipe_name || "");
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
    setCookingTime([
      currentFilters.min_cooking_time ?? 0,
      currentFilters.max_cooking_time ?? TIME_MAX,
    ]);
    setPrepTime([
      currentFilters.min_prep_time ?? 0,
      currentFilters.max_prep_time ?? TIME_MAX,
    ]);
    setSortBy(currentFilters.sort_by ?? "");
    setDescending(currentFilters.descending ?? false);
  }, [currentFilters]);

  // Load metadata
  useEffect(() => {
    if (filtersMetadata) {
      setDietaryStyles(filtersMetadata.dietary_styles.sort());

      if (selectedContinent && selectedContinent in filtersMetadata.regions) {
        setRegions(Object.keys(filtersMetadata.regions[selectedContinent]));
        if (
          selectedRegion &&
          selectedRegion in filtersMetadata.regions[selectedContinent]
        ) {
          setCountries(
            filtersMetadata.regions[selectedContinent][selectedRegion].sort(),
          );
        }
      }
    }
  }, [filtersMetadata, selectedContinent, selectedRegion]);

  const handleContinentChange = (continent: string) => {
    setSelectedContinent(continent);
    setSelectedRegion("");
    setSelectedCountry("");

    if (filtersMetadata && continent in filtersMetadata.regions) {
      const regionNames = Object.keys(filtersMetadata.regions[continent]);

      setRegions(regionNames.sort());
      setCountries([]);
    } else {
      setRegions([]);
      setCountries([]);
    }
  };

  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setSelectedCountry("");

    if (
      selectedContinent &&
      filtersMetadata?.regions[selectedContinent]?.[region]
    ) {
      setCountries(filtersMetadata.regions[selectedContinent][region].sort());
    } else {
      setCountries([]);
    }
  };

  const handleApplyFilters = () => {
    const params = new URLSearchParams();

    if (selectedContinent) params.set("continent", selectedContinent);
    if (selectedRegion) params.set("region", selectedRegion);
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

    if (cookingTime[0] > 0) {
      params.set("min_cooking_time", String(cookingTime[0]))
    }

    if (cookingTime[1] < TIME_MAX){
      params.set("max_cooking_time", String(cookingTime[1]))
    }
    if (prepTime[0] > 0){
      params.set("min_prep_time", String(prepTime[0]))
    }
    if (prepTime[1] < TIME_MAX) {
      params.set("max_prep_time", String(prepTime[1]))
    }

    if (sortBy) {
      params.set("sort_by", sortBy);
      if (descending) {
        params.set("descending", "true")
      }
    }

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const continents = filtersMetadata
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
            label="Select Continent"
            placeholder="Any"
            selectedKey={selectedContinent}
            onSelectionChange={(key) => {
              handleContinentChange(key as string);
            }}
          >
            {continents.map((continent) => (
              <AutocompleteItem key={continent}>{continent}</AutocompleteItem>
            ))}
          </Autocomplete>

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
          <Slider
            label="Cooking time (min)"
            maxValue={TIME_MAX}
            minValue={0}
            size="sm"
            step={5}
            value={cookingTime}
            onChange={(value) => setCookingTime(value as [number, number])}
          />

          <Slider
            label="Preparation time (min)"
            maxValue={TIME_MAX}
            minValue={0}
            size="sm"
            step={5}
            value={prepTime}
            onChange={(value) => setPrepTime(value as [number, number])}
          />

          <Autocomplete
            label="Sort by"
            placeholder="Default"
            selectedKey={sortBy}
            onSelectionChange={(key) => setSortBy((key as SortField) ?? "")}
          >
            {SORT_OPTIONS.map((option) => (
              <AutocompleteItem key={option.key}>{option.label}</AutocompleteItem>
            ))}
          </Autocomplete>

          <Button variant="flat" onPress={() => setDescending((d) => !d)}>
            {descending ? "Descending" : "Ascending"}
          </Button>

          <div className="col-span-full flex justify-center mt-4">
            <Button onPress={handleApplyFilters}>Search Recipes</Button>
          </div>
        </div>
      </div>
    </section>
  );
};