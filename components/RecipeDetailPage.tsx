"use client";

import { Card, CardHeader, CardBody } from "@heroui/card";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter
} from "@heroui/modal";
import { IngredientCard } from "./IngredientCard";
import NutritionalTable from "./NutritionalTable";
import IngredientsTable from "./IngredientsDetailsTable";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/react";
import { Accordion, AccordionItem } from "@heroui/react";
import { Breadcrumbs, BreadcrumbItem } from "@heroui/breadcrumbs";
import { Clock, Users } from "lucide-react";


import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { Chip } from "@heroui/chip";
import { Tabs, Tab } from "@heroui/tabs";
import { motion } from "framer-motion";
import {
    Apple,
    ListOrdered,
    Utensils,
    Flame,
    GalleryVertical,
    Info,
} from "lucide-react";
import { RecipeDetail } from "@/types/recipe";
import React from "react";
import { NutritionOverview } from "./NutritionOverview";


export const cleanImageUrls = (urls?: string[]) => {
    if (!urls) return [];
    const seen = new Set<string>();
    return urls
        .map((url) => url?.replace(/\/f_auto.*\/v1\//, "/v1/"))
        .filter((u) => {
            if (!u || seen.has(u)) return false;
            seen.add(u);
            return true;
        });
};


interface RecipeDetailProps {
    recipe: RecipeDetail;
}

export default function RecipeDetailPage({ recipe }: RecipeDetailProps) {
    const scrollToRow = (index: number) => {
        console.log('clicked');
        const element = document.getElementById(`ingredient-${index}`);
        if (element) {
            element.classList.add("highlight-row");
            element.scrollIntoView({ behavior: "smooth", block: "center" });
            setTimeout(() => element.classList.remove("highlight-row"), 1000);
        }
      };

    return (
        <div className="h-screen flex flex-col">
            <div>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-6 flex flex-col lg:flex-row gap-6"
                >
                    {/* Left Column - Image */}
                    <div className="relative w-full lg:w-1/2 h-[350px] lg:h-auto aspect-[4/3]">
                        <Image
                            isBlurred
                            src={recipe.primary_image?.replace(/\/f_auto.*\/v1\//, "/v1/") || ""}
                            alt={recipe.title}
                            className="w-full h-full object-cover rounded-2xl"
                        />
                        <div className="z-10 absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white rounded-2xl">
                            <h1 className="text-3xl font-bold">{recipe.title}</h1>
                            {/* <p className="opacity-90 mt-2">{recipe.description}</p> */}
                        </div>
                    </div>

                    {/* Right Column - Profile / Details */}
                    <div className="flex-1 flex flex-col gap-6">
                        <div className="m-6 gap-4 flex flex-col">
                            <Breadcrumbs>
                                <BreadcrumbItem>{recipe.cuisine_group}</BreadcrumbItem>
                                <BreadcrumbItem>{recipe.region}</BreadcrumbItem>
                                <BreadcrumbItem>{recipe.country}</BreadcrumbItem>
                            </Breadcrumbs>
                            {recipe.dietary_style && (
                                <Chip color="success">{recipe.dietary_style}</Chip>
                            )}

                            <div className="grid grid-cols-2 gap-3 text-gray-600 text-sm mt-4 max-w-sm">
                                {recipe.preparation_time && (
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        Prep: {recipe.preparation_time} min
                                    </span>
                                )}
                                {recipe.cooking_time && (
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        Cook: {recipe.cooking_time} min
                                    </span>
                                )}
                                {recipe.servings && (
                                    <span className="flex items-center gap-1">
                                        <Users className="w-4 h-4" />
                                        Servings: {recipe.servings}
                                    </span>
                                )}
                            </div>
                        </div>
                        {/* Nutrition & other details */}
                        <NutritionOverview {...recipe} />

                    </div>
                </motion.div>
            </div>

            {/* Tabs Navigation */}
            <Tabs
                // isVertical
                aria-label="Recipe Sections"
                variant="underlined"
                color="primary"
                // fullWidth
                className="shadow-md"
            >
                {/* Overview */}
                {/* <Tab
                    key="overview"
                    title={
                        <span className="flex items-center gap-2">
                            <Info size={16} /> Overview
                        </span>
                    }
                >
                </Tab> */}

                {/* Ingredients */}
                <Tab
                    key="ingredients"
                    title={
                        <span className="flex items-center gap-2">
                            <Apple size={16} /> Ingredients
                        </span>
                    }
                >
                    <Card className="m-6">
                        <CardHeader className="flex justify-between items-center">
                            <h3 className="text-lg font-semibold">Ingredients</h3>
                        </CardHeader>
                        <CardBody>
                            <div className="grid md:grid-cols-5 gap-4">
                                {recipe.ingredients.map((ing: any, i: number) => (
                                    <div onClick={() => scrollToRow(i)} className="cursor-pointer">
                                        <IngredientCard key={i} ingredient={ing} index={i} />
                                    </div>
                                ))}
                            </div>
                            {/* <hr className="my-4 border-gray-200" /> */}
                        </CardBody>
                    </Card>

                    {/* Full Tabular View */}
                    <Card className="m-6">
                        <CardBody className="overflow-x-auto">
                            <Accordion 
                                variant="shadow" 
                                defaultExpandedKeys={["0"]}
                                itemClasses={{
                                    title: "cursor-pointer"
                                    }}
                            >
                                <AccordionItem
                                    key={0}
                                    title={"Ingredients Details"}
                                    subtitle={`${recipe.ingredients.length} ingredients`}
                                >
                                    <IngredientsTable ingredients={recipe.ingredients} />
                                </AccordionItem>
                            </Accordion>
                        </CardBody>
                    </Card>

                </Tab>

                {/* Instructions */}
                <Tab
                    key="instructions"
                    title={
                        <span className="flex items-center gap-2">
                            <ListOrdered size={16} /> Instructions
                        </span>
                    }
                >
                    <Card className="m-6">
                        <CardHeader>Instructions</CardHeader>
                        <CardBody>
                            <ol className="list-decimal list-inside space-y-3">
                                {recipe.instructions?.map((step, i) => {
                                    const cleanStep = step.replace(/^\d+[\.\)]\s*/, "");
                                    return <li key={i}>{cleanStep}</li>;
                                })}
                            </ol>
                        </CardBody>
                    </Card>
                </Tab>

                { /* Temporal Process */}
                <Tab
                    key="temporal"
                    title={
                        <span className="flex items-center gap-2">
                            <Flame size={16} /> Temporal Process
                        </span>
                    }
                >
                    <Card className="m-6">
                        <CardHeader>Temporal Process</CardHeader>
                        <CardBody>
                            {recipe.temporal_process && recipe.temporal_process.length > 0 ? (
                                <Accordion itemClasses={{
                                    title: "cursor-pointer"
                                }} variant="splitted" selectionMode="multiple">
                                    {(
                                        Object.entries(
                                            recipe.temporal_process.reduce((acc: Record<string, any[]>, step: any) => {
                                                const stage = step["Stage"] || "Unknown Stage";
                                                if (!acc[stage]) acc[stage] = [];
                                                acc[stage].push(step);
                                                return acc;
                                            }, {})
                                        ) as [string, any[]][]
                                    ).map(([stage, steps]) => (
                                        <AccordionItem key={stage} title={stage}>
                                            <ul className="border-l-2 border-primary pl-4 space-y-3">
                                                {steps.map((step) => (
                                                    <li
                                                        key={step["Process Number"]}
                                                        className="relative before:absolute"
                                                    >
                                                        <span className="font-medium">
                                                            Step {step["Process Number"]}:
                                                        </span>{" "}
                                                        {step["Description"]}
                                                    </li>
                                                ))}
                                            </ul>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            ) : (
                                <p>No temporal process defined.</p>
                            )}
                        </CardBody>
                    </Card>
                </Tab>


                {/* Utensils */}
                <Tab
                    key="utensils"
                    title={
                        <span className="flex items-center gap-2">
                            <Utensils size={16} /> Utensils
                        </span>
                    }
                >
                    <Card className="m-6">
                        <CardHeader>Utensils Used</CardHeader>
                        <CardBody>
                            {recipe.utensils_used?.length ? (
                                <div className="flex flex-wrap gap-2">
                                    {recipe.utensils_used.map((ut, i) => (
                                        <Chip key={i}>{ut}</Chip>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm">No utensils listed.</p>
                            )}
                        </CardBody>
                    </Card>
                </Tab>

                {/* Nutrition */}
                <Tab
                    key="nutrition"
                    title={
                        <span className="flex items-center gap-2">
                            <Flame size={16} /> Nutrition
                        </span>
                    }
                >
                    <Card className="m-6">
                        <CardHeader>Nutritional Profile</CardHeader>
                        <CardBody>
                            {recipe.nutritional_profile?.length ? (
                                <NutritionalTable data={recipe.nutritional_profile} />
                            ) : null}
                        </CardBody>
                    </Card>
                </Tab>

                {/* Gallery */}
                <Tab
                    key="gallery"
                    title={
                        <span className="flex items-center gap-2">
                            <GalleryVertical size={16} /> Gallery
                        </span>
                    }
                >
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-4">Gallery</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {cleanImageUrls(recipe.other_images)?.map((img, i) => (

                                <Image
                                    isBlurred
                                    key={i}
                                    src={img}
                                    alt={`Recipe image ${i + 1}`}
                                    className="object-cover hover:scale-105 transition-transform"
                                />
                            ))}
                        </div>
                    </div>
                </Tab>
            </Tabs>
        </div>
    );
}
