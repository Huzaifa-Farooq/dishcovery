"use client";


import { Link } from "@heroui/link";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { button as buttonStyles } from "@heroui/theme";
import { Button } from "@heroui/button";
import { Select, SelectSection, SelectItem } from "@heroui/select";
import { Slider } from "@heroui/slider";
import { Input } from "@heroui/input";
import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import { SearchResults } from "@/components/SearchResultsPage";

import React from "react";
import { useState, useEffect } from "react";
import { getRegions, getCountries, getdietrayStyles } from "@/lib/api";
import { RecipeFilters } from "@/types/recipe";

import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import {
  GithubIcon,
  Logo,
  SearchIcon,
  HeartFilledIcon
} from "@/components/icons";


export default function Home() {
  const [regions, setRegions] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [dietaryStyles, setdietaryStyles] = useState<string[]>([]);

  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedDiet, setSelectedDiet] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [calories, setCalories] = useState<[number, number]>([0, 0]);
  const [protein, setProtein] = useState<[number, number]>([0, 0]);
  const [fat, setFat] = useState<[number, number]>([0, 0]);
  const [carbHyd, setCarbHyd] = useState<[number, number]>([0, 0]);
  const [filters, setFilters] = useState<RecipeFilters | null>(null);

  const pageSize = 10;


  useEffect(() => {
    getRegions().then(setRegions);
    getCountries().then(setCountries);
    getdietrayStyles().then(setdietaryStyles);
  }, []);

  useEffect(() => {
    console.log({
      selectedCountry,
      selectedRegion,
      selectedDiet,
      searchQuery,
      calories,
      protein,
    });
  }, [selectedCountry, selectedRegion, selectedDiet, searchQuery, calories, protein]);

  const handleFiltersSubmission = () => {
    const rangeFilter = (
      key: string,
      [min, max]: [number, number]
    ) => {
      return min !== 0 || max !== 0
        ? { [`min_${key}`]: min, [`max_${key}`]: max }
        : {};
    }

    const filters: RecipeFilters = {
      country: selectedCountry,
      region: selectedRegion,
      title: searchQuery || undefined,
      dietary_style: selectedDiet,
      ...rangeFilter("calories", calories),
      ...rangeFilter("protein", protein),
      ...rangeFilter("carb", carbHyd),
    };

    setFilters(filters);
  }

  return (
    <>
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-xl text-center justify-center">
          <span className={title()}>Discover&nbsp;</span>
          <span className={title({ color: "violet" })}>flavors&nbsp;</span>
          <br />
          <span className={title()}>
            from every corner of the world.
          </span>
          <div className={subtitle({ class: "mt-4" })}>
            Search, explore, and cook recipes by country, region, or dietary style.
          </div>
        </div>
      </section>

      <section id="search" className="flex flex-col items-center gap-6 py-8 md:py-10">
        <div className="max-w-4xl w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
          <div className="grid lg:grid-cols-3 gap-4">
            <Autocomplete
              label="Select Country"
              placeholder="Any"
              onInputChange={setSelectedCountry}
            >
              {countries.map((country) => (
                <AutocompleteItem key={country}>{country}</AutocompleteItem>
              ))}
            </Autocomplete>

            <Autocomplete
              label="Select Region"
              placeholder="Any"
              onInputChange={setSelectedRegion}
            >
              {regions.map((region) => (
                <AutocompleteItem key={region}>{region}</AutocompleteItem>
              ))}
            </Autocomplete>

            <Autocomplete
              label="Dietary Style"
              placeholder="All"
              onInputChange={setSelectedDiet}
            >
              {dietaryStyles.map((style) => (
                <AutocompleteItem key={style}>{style}</AutocompleteItem>
              ))}
            </Autocomplete>

            <Input
              placeholder="Search by title"
              startContent={<SearchIcon className="text-base text-default-400 pointer-events-none flex-shrink-0" />}
              aria-label="Search"
              labelPlacement="outside"
              type="search"
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <Slider
              size="sm"
              label="Calories"
              minValue={0}
              maxValue={50000}
              step={1}
              defaultValue={calories}
              onChange={(value) => setCalories(value as [number, number])}
            />

            <Slider
              size="sm"
              label="Protein (g)"
              minValue={0}
              maxValue={50000}
              step={1}
              defaultValue={protein}
              onChange={(value) => setProtein(value as [number, number])}
            />

            <Slider
              size="sm"
              label="Fat (g)"
              minValue={0}
              maxValue={50000}
              step={1}
              defaultValue={fat}
              onChange={(value) => setFat(value as [number, number])}
            />

            <Slider
              size="sm"
              label="Carbohydrates (g)"
              minValue={0}
              maxValue={50000}
              step={1}
              defaultValue={carbHyd}
              onChange={(value) => setCarbHyd(value as [number, number])}
            />


            <div className="col-span-full flex justify-center mt-4">
              <Button onClick={handleFiltersSubmission} >Search Recipes</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 py-8 md:py-10">
        {
          filters ? <SearchResults filters={filters} /> : null
        }
      </section>
    </>

  );
}
