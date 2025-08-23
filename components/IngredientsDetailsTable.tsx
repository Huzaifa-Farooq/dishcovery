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

export default function IngredientsTable({ ingredients }: IngredientsTableProps) {
  const [query, setQuery] = useState("");

  // Filter by ingredient name
  const filteredData = useMemo(() => {
    if (!query) return ingredients;
    return ingredients.filter((ing) =>
      ing["Ingredient Name"]?.toLowerCase().includes(query.toLowerCase())
    );
  }, [ingredients, query]);

  return (
    <div className="space-y-4">
      {/* Search input */}
      <Input
        isClearable
        placeholder="Search ingredients..."
        value={query}
        onValueChange={setQuery}
        className="max-w-sm"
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
              <TableCell>{ing["Ingredient Name"]}</TableCell>
              <TableCell>{ing.Quantity || "-"}</TableCell>
              <TableCell>{ing.Unit || "-"}</TableCell>
              <TableCell>{ing.State || "-"}</TableCell>
              <TableCell>{ing["Energy (kcal)"] || "-"}</TableCell>
              <TableCell>{ing.Carbohydrates || "-"}</TableCell>
              <TableCell>{ing["Protein (g)"] || "-"}</TableCell>
              <TableCell>{ing["Total Lipid (Fat) (g)"] || "-"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
