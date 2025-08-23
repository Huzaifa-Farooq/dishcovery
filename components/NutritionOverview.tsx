import { Card, CardHeader, CardBody } from "@heroui/card";
import { Flame, Droplet, BarChart2 } from "lucide-react";


interface NutritionOverviewProps {
    calories?: number;
    protein?: number;
    fat?: number;
    carbohydrates?: number;
}

export const NutritionOverview = ({ calories, protein, fat, carbohydrates }: NutritionOverviewProps) => {
    const format = (val?: number) => (val !== undefined ? val.toFixed(1) : "—");

    const items = [
        { label: "Calories", value: format(calories), icon: <Flame className="w-5 h-5 text-red-500" />, unit: "kcal" },
        { label: "Protein", value: format(protein), icon: <Droplet className="w-5 h-5 text-blue-500" />, unit: "g" },
        { label: "Fat", value: format(fat), icon: <Flame className="w-5 h-5 text-yellow-500" />, unit: "g" },
        { label: "Carbs", value: format(carbohydrates), icon: <BarChart2 className="w-5 h-5 text-green-500" />, unit: "g" },
    ];

    return (
        <Card className="m-6">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Flame size={16} /> Nutrition Overview
                </div>
            </CardHeader>
            <CardBody>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    {items.map((item) => (
                        <div key={item.label} className="flex flex-col items-center gap-1">
                            <div className="flex items-center gap-1">
                                {item.icon}
                                <span className="font-medium">{item.label}</span>
                            </div>
                            <span className="font-semibold">
                                {item.value} ({item.unit})
                                {/* <span className="text-sm text-gray-500">{item.unit}</span> */}
                            </span>
                        </div>
                    ))}
                </div>
            </CardBody>
        </Card>
    );
};
