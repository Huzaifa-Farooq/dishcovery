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
import { Nutrient } from "@/types/recipe";


export default function NutritionalTable({ data }: { data: Nutrient[] }) {
  const [query, setQuery] = useState("");

  // Filter nutrients by search
  const filteredData = useMemo(() => {
    if (!query) return data;
    return data.filter((n) =>
      n.Nutrient.toLowerCase().includes(query.toLowerCase())
    );
  }, [data, query]);

  return (
    <div className="space-y-4">
      {/* Search input */}
      <Input
        isClearable
        placeholder="Search nutrients..."
        value={query}
        onValueChange={setQuery}
        className="max-w-sm"
      />

      {/* Table */}
      <Table aria-label="Nutritional information" removeWrapper>
        <TableHeader>
          <TableColumn className="w-2/3">Nutrient</TableColumn>
          <TableColumn className="text-right">Amount</TableColumn>
        </TableHeader>
        <TableBody emptyContent={"No matching nutrients found."}>
          {filteredData.map((nutrient, i) => (
            <TableRow key={i}>
              <TableCell className="font-medium">{nutrient.Nutrient}</TableCell>
              <TableCell className="text-right text-gray-500">
                {nutrient.Quantity}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
