"use client";


import { Link } from "@heroui/link";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { button as buttonStyles } from "@heroui/theme";
import { Button } from "@heroui/button";
import { Select, SelectSection, SelectItem } from "@heroui/select";
import { Slider } from "@heroui/slider";
import { Input } from "@heroui/input";

import React from "react";
import useSWR from "swr";
import { useState, useEffect } from "react";
import { getRegions, getCountries, listRecipes, filterRecipes, getdietrayStyles } from "@/lib/api";
import { PaginatedRecipes } from "@/types/recipe";
import { RecipeCard } from "@/components/recipeCard";
import { RecipeFilters } from "@/types/recipe";

import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import {
  GithubIcon,
  Logo,
  SearchIcon,
  HeartFilledIcon
} from "@/components/icons";
import { Pagination } from "@heroui/pagination";


export default function Home() {
  const [regions, setRegions] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [dietaryStyles, setdietaryStyles] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<PaginatedRecipes | null>(null);

  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedDiet, setSelectedDiet] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [calories, setCalories] = useState<number[]>([100, 500]);
  const [protein, setProtein] = useState<number[]>([100, 500]);
  const [fat, setFat] = useState<number[]>([0, 50]);
  const [page, setPage] = useState<number>(1);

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

  const handleFiltersSubmission = (pageNum: number = 1) => {
    pageNum = Number(pageNum);
    setPage(pageNum);
    
    const filters: RecipeFilters = {
      country: selectedCountry,
      region: selectedRegion,
      title: searchQuery || undefined,
      dietary_style: selectedDiet,
      min_calories: calories[0],
      max_calories: calories[1],
      min_protein: protein[0],
      max_protein: protein[1],
      min_fat: fat[0],
      max_fat: fat[1],
    };
    // listRecipes(0, 10).then(setRecipes);
    const skip = (pageNum - 1) * pageSize || 0;
    // setRecipes(null);
    filterRecipes(filters, skip, 10).then(setRecipes);
  }

  const sliderDefaults = {
    calories: { min: 0, max: 2000 },
    protein: { min: 0, max: 200 },
    fat: { min: 0, max: 100 },
    carbs: { min: 0, max: 300 },
  };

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

        {/* 
      <div className="flex gap-3">
        <Link
          isExternal
          className={buttonStyles({
            color: "primary",
            radius: "full",
            variant: "shadow",
          })}
          href={siteConfig.links.docs}
        >
          Documentation
        </Link>
        <Link
          isExternal
          className={buttonStyles({ variant: "bordered", radius: "full" })}
          href={siteConfig.links.github}
        >
          <GithubIcon size={20} />
          GitHub
        </Link>
      </div> */}
      </section>

      <section className="flex flex-col items-center gap-6 py-8 md:py-10">
        <div className="max-w-4xl w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
          <div className="grid lg:grid-cols-3 gap-4">
            <Select 
              placeholder="Select Country"
              onChange={(e) => setSelectedCountry(e.target.value)}
              >
              {countries.map((country) => (
                <SelectItem key={country}>{country}</SelectItem>
              ))}
            </Select>

            <Select 
              placeholder="Select Region"
              onChange={(e) => setSelectedRegion(e.target.value)}
            >
              {regions.map((region) => (
                <SelectItem key={region}>{region}</SelectItem>
              ))}
            </Select>

            <Select 
              placeholder="Dietary Style"
              onChange={(e) => setSelectedDiet(e.target.value)}
              >
              {dietaryStyles.map((style) => (
                <SelectItem key={style}>{style}</SelectItem>
              ))}
            </Select>

            {/* <Select placeholder="Select Cuisine">
              {cuisines.map((cuisine) => (
                <SelectItem key={cuisine.value}>{cuisine.label}</SelectItem>
              ))}
            </Select> */}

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
              maxValue={2000}
              step={1}
              defaultValue={[0, 500]}
              onChange={(value) => setCalories(value as number[])}
            />

            <Slider 
              size="sm" 
              label="Protein (g)" 
              minValue={0} 
              maxValue={2000} 
              step={1} 
              defaultValue={[0, 500]}
              onChange={(value) => setProtein(value as number[])}
            />

            <Slider
              size="sm"
              label="Fat (g)"
              minValue={0}
              maxValue={500}
              step={1}
              value={fat}
              onChange={(value) => setFat(value as number[])}
            />

            <div className="col-span-full flex justify-center mt-4">
              <Button onClick={ handleFiltersSubmission } >Search Recipes</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 py-8 md:py-10">
      {recipes && recipes.items.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {recipes.items.map((item, idx) => (
                <RecipeCard key={idx} recipe={item} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <Pagination
                page={page}
                total={Math.ceil(recipes.total / pageSize)}
                onChange={(p: number) => {handleFiltersSubmission(p)} }
                showControls
              />
            </div>
          </>
        ) : (
          <div className="text-center text-gray-500">
            {recipes ? "No recipes found." : "Use filters above to search recipes."}
          </div>
        )}
      </section>
    </>

  );
}
