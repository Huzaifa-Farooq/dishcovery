"use client";

import { scaleLinear } from "d3-scale";
import {
    ComposableMap,
    Geographies,
    Geography,
    Sphere,
    Graticule,
    ZoomableGroup
} from "react-simple-maps";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Tooltip } from "@heroui/tooltip";
import { Marker, Annotation } from "react-simple-maps";



const geoUrl = "/geo.json";

export default function WorldMap() {
    const router = useRouter();
    const [tooltipContent, setTooltipContent] = useState("");
    const [coords, setCoords] = useState<[number, number] | null>(null);

    const data: Record<string, number> = {
        "Belgian": 340,
        "Nigerian": 2519,
        "Filipino": 540,
        "Iraqi": 100,
        "Dutch": 700,
        "Laotian": 40,
        "Colombian": 140,
        "Indian": 5980,
        "Brazilian": 440,
        "Irish": 2517,
        "Cuban": 540,
        "French": 6374,
        "Czech": 240,
        "Korean": 660,
        "Russian": 840,
        "Polish": 700,
        "Lebanese": 460,
        "Chinese": 5812,
        "Norwegian": 400,
        "Rest Middle Eastern": 2300,
        "Mongolian": 60,
        "Indonesian": 360,
        "Pakistani": 360,
        "Nepalese": 80,
        "Palestinian": 60,
        "Honduran": 339,
        "Chilean": 160,
        "English": 2840,
        "Danish": 400,
        "Greek": 4177,
        "Rest Caribbean": 2197,
        "Guatemalan": 40,
        "Namibian": 14,
        "New Zealander": 1120,
        "Japanese": 2040,
        "Israeli": 20,
        "Argentine": 6038,
        "Hungarian": 560,
        "Saudi Arabian": 100,
        "Ecuadorean": 20,
        "Angolan": 12,
        "Rest Eastern European": 100,
        "Icelandic": 9,
        "Egyptian": 320,
        "Australian": 4678,
        "German": 2580,
        "Italian": 16574,
        "Costa Rican": 36,
        "Scottish": 1119,
        "Jamaican": 40,
        "Peruvian": 240,
        "Ethiopian": 140,
        "Puerto Rican": 220,
        "Cambodian": 80,
        "Canadian": 6699,
        "Finnish": 140,
        "Portuguese": 680,
        "Moroccan": 1559,
        "Bangladeshi": 16,
        "Mexican": 14446,
        "Libyan": 20,
        "Austrian": 340,
        "Malaysian": 220
    };

    const demonymToCountry: Record<string, string> = {
        Belgian: "Belgium",
        Nigerian: "Nigeria",
        Filipino: "Philippines",
        Iraqi: "Iraq",
        Dutch: "Netherlands",
        Laotian: "Laos",
        Colombian: "Colombia",
        Indian: "India",
        Brazilian: "Brazil",
        Irish: "Ireland",
        Cuban: "Cuba",
        French: "France",
        Czech: "Czech Republic",
        Korean: "South Korea",
        Russian: "Russia",
        Polish: "Poland",
        Lebanese: "Lebanon",
        Chinese: "China",
        Norwegian: "Norway",
        "Rest Middle Eastern": "Middle East", // custom / aggregated group
        Mongolian: "Mongolia",
        Indonesian: "Indonesia",
        Pakistani: "Pakistan",
        Nepalese: "Nepal",
        Palestinian: "Palestine",
        Honduran: "Honduras",
        Chilean: "Chile",
        English: "United Kingdom",
        Danish: "Denmark",
        Greek: "Greece",
        "Rest Caribbean": "Caribbean", // custom / aggregated group
        Guatemalan: "Guatemala",
        Namibian: "Namibia",
        "New Zealander": "New Zealand",
        Japanese: "Japan",
        Israeli: "Israel",
        Argentine: "Argentina",
        Hungarian: "Hungary",
        "Saudi Arabian": "Saudi Arabia",
        Ecuadorean: "Ecuador",
        Angolan: "Angola",
        "Rest Eastern European": "Eastern Europe", // custom / aggregated group
        Icelandic: "Iceland",
        Egyptian: "Egypt",
        Australian: "Australia",
        German: "Germany",
        Italian: "Italy",
        "Costa Rican": "Costa Rica",
        Scottish: "United Kingdom", // Scotland handled as UK
        Jamaican: "Jamaica",
        Peruvian: "Peru",
        Ethiopian: "Ethiopia",
        "Puerto Rican": "Puerto Rico",
        Cambodian: "Cambodia",
        Canadian: "Canada",
        Finnish: "Finland",
        Portuguese: "Portugal",
        Moroccan: "Morocco",
        Bangladeshi: "Bangladesh",
        Mexican: "Mexico",
        Libyan: "Libya",
        Austrian: "Austria",
        Malaysian: "Malaysia",
    };

    const maxCount = Math.max(...Object.values(data));

    const dynamicScale = scaleLinear<string>()
        .domain([0, maxCount])
        .range(["#fecaca", "#b91c1c"]);

    return (
        <>
            <ComposableMap projection="geoMercator">
                <ZoomableGroup center={[0, 0]}>
                    <Sphere id="sphere" fill="none" stroke="#E4E5E6" strokeWidth={0.5} />
                    <Graticule stroke="#E4E5E6" strokeWidth={0.5} />
                    {Object.keys(data).length > 0 && (
                        <Geographies geography={geoUrl}>
                            {({ geographies }) =>
                                geographies.map((geo) => {
                                    const countryName = geo.properties.name;
                                    const demonym = Object.keys(demonymToCountry).find(
                                        (d) => demonymToCountry[d] === countryName
                                    );
                                    const count = demonym ? data[demonym] : 0;

                                    return (
                                        <Geography
                                            key={geo.rsmKey}
                                            geography={geo}
                                            fill={dynamicScale(count) || "#F5F4F6"}
                                            stroke="#450a0a"
                                            strokeWidth={0.1}
                                            style={{
                                                default: { outline: "none" },
                                                hover: { fill: "#f87171", outline: "none" },
                                                pressed: { fill: "#dc2626", outline: "none" },
                                            }}
                                            onMouseEnter={(evt) => {
                                                setTooltipContent(`${countryName}: ${count.toLocaleString()} recipes`);
                                                setCoords([evt.clientX, evt.clientY]); // save mouse position
                                            }}
                                            onMouseMove={(evt) => {
                                                setCoords([evt.clientX, evt.clientY]);
                                            }}
                                            onMouseLeave={() => {
                                                setTooltipContent("");
                                                setCoords(null);
                                            }}
                                            onClick={() => {
                                                if (demonym && count) {
                                                    router.push(`/recipe/cuisine/${demonym}`);
                                                }
                                            }}
                                        />
                                    );
                                })
                            }
                        </Geographies>
                    )}
                           <Annotation
  subject={[12.5674, 41.8719]}
  dx={-50}
  dy={-30}
  connectorProps={{
    stroke: "#b91c1c",
    strokeWidth: 1,
    strokeLinecap: "round",
  }}
>
  <text className="text-xs fill-red-700">Italy (16,574 recipes)</text>
</Annotation>
                </ZoomableGroup>
            </ComposableMap>
            {coords && tooltipContent && (
                <div
                    style={{
                        position: "fixed",
                        top: coords[1] + 12,
                        left: coords[0] + 12,
                        background: "white",
                        padding: "4px 8px",
                        borderRadius: "6px",
                        fontSize: "0.8rem",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                        pointerEvents: "none",
                        zIndex: 10,
                    }}
                >
                    {tooltipContent}
                </div>
            )}
        </>
    );
}
