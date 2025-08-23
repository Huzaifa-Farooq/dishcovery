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
    return (
        <div className="h-screen flex flex-col">
            {/* Tabs Navigation */}
            <Tabs
                aria-label="Recipe Sections"
                variant="solid"
                color="primary"
                fullWidth
                className="shadow-md"
            >
                {/* Overview */}
                <Tab
                    key="overview"
                    title={
                        <span className="flex items-center gap-2">
                            <Info size={16} /> Overview
                        </span>
                    }
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-6 space-y-6"
                    >
                        <div className="relative overflow-hidden shadow-md">
                            <Image
                                src={recipe.primary_image?.replace(/\/f_auto.*\/v1\//, "/v1/") || "/placeholder.jpg"}
                                alt={recipe.title}
                                className="w-full h-[350px] object-cover"
                            />
                            <div className="z-10 absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white">
                                <h1 className="text-3xl font-bold">{recipe.title}</h1>
                                <p className="opacity-90 mt-2">{recipe.description}</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Breadcrumbs>
                                <BreadcrumbItem>{recipe.cuisine_group}</BreadcrumbItem>
                                <BreadcrumbItem>{recipe.region}</BreadcrumbItem>
                                <BreadcrumbItem>{recipe.country}</BreadcrumbItem>
                            </Breadcrumbs>
                            {recipe.dietary_style && (
                                <Chip color="success">{recipe.dietary_style}</Chip>
                            )}
                        </div>
                        <NutritionOverview {...recipe} />
                    </motion.div>
                </Tab>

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
                                    <IngredientCard key={i} ingredient={ing} index={i} />
                                ))}
                            </div>
                            {/* <hr className="my-4 border-gray-200" /> */}
                        </CardBody>
                    </Card>

                    {/* Full Tabular View */}
                    <Card className="m-6">
                        <CardBody className="overflow-x-auto">
                            <Accordion>
                                <AccordionItem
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
                                <Accordion variant="splitted" selectionMode="multiple">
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
