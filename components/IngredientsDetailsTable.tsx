"use client";

import { useState, useMemo } from "react";
import { Input } from "@heroui/input";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";

import { Ingredient } from "@/types/recipe";

interface IngredientsTableProps {
  ingredients: Ingredient[];
}

export default function IngredientsTable({
  ingredients,
}: IngredientsTableProps) {
  const [query, setQuery] = useState("");

  // Filter by ingredient name
  const filteredData = useMemo(() => {
    if (!query) return ingredients;

    return ingredients.filter((ing) =>
      ing.ingredient?.toLowerCase().includes(query.toLowerCase()),
    );
  }, [ingredients, query]);

  return (
    <div className="space-y-4">
      {/* Search input */}
      <Input
        isClearable
        className="max-w-sm"
        placeholder="Search ingredients..."
        value={query}
        onValueChange={setQuery}
      />

      <Table>
        <TableHeader>
          <TableColumn>Ingredient</TableColumn>
          <TableColumn>Qty</TableColumn>
          <TableColumn>Unit</TableColumn>
          <TableColumn>State</TableColumn>
          <TableColumn>Energy (kcal)</TableColumn>
          <TableColumn>Carbs</TableColumn>
          <TableColumn>Protein</TableColumn>
          <TableColumn>Fat</TableColumn>
        </TableHeader>
        <TableBody emptyContent={"No rows to display."}>
          {filteredData.map((ing, i) => (
            <TableRow key={i} id={`ingredient-${i}`}>
              <TableCell>{ing.ingredient}</TableCell>
              <TableCell>{ing.quantity || "-"}</TableCell>
              <TableCell>{ing.unit || "-"}</TableCell>
              <TableCell>{ing.state || "-"}</TableCell>
              <TableCell>{ing.energy_kcal || "-"}</TableCell>
              <TableCell>{ing.carbohydrates || "-"}</TableCell>
              <TableCell>{ing.protein_g || "-"}</TableCell>
              <TableCell>{ing.total_lipid_fat_g || "-"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
