"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";
import { Image } from "@heroui/image";
import { useState } from "react";
import { Modal, ModalContent, ModalBody, ModalHeader, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/button";
import { useDisclosure } from "@heroui/modal";
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

interface RecipeGalleryProps {
    images?: string[];
}

export const resizeImage = (
    url: string,
    width?: number,
    height?: number,
    quality: number = 50
) => {
    const parts = url.split("/v1/");
    if (parts.length < 2) return url;

    if (!width && !height) return url.replace(/f_auto[^/]*\//, "");

    const imgDimension = [
        "f_auto",
        `q_${quality}`,
        width ? `w_${width}` : null,
        height ? `h_${height}` : null,
    ]
        .filter(Boolean)
        .join(",");

    return url.replace(/f_auto[^/]*\//, imgDimension + "/");
};

export const cleanImageUrls = (urls?: string[]) => {
    if (!urls) return [];
    const seen = new Set<string>();
    return urls
        .map((url) => resizeImage(url))
        .filter((u) => {
            if (!u || seen.has(u)) return false;
            seen.add(u);
            return true;
        });
};

export const RecipeGallery = ({ images }: RecipeGalleryProps) => {
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const [activeImage, setActiveImage] = useState<string | null>(null);

    if (!images || images.length === 0) return null;

    const cleanedImages = cleanImageUrls(images);

    const openModal = (img: string) => {
        setActiveImage(img);
        onOpen(); // opens HeroUI modal
    };

    return (
        <div className="w-full max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Gallery</h2>

            {/* Main Swiper */}
            <Swiper
                modules={[Navigation, Pagination, Autoplay, FreeMode]}
                navigation
                pagination={{ clickable: true }}
                loop
                autoplay={{ delay: 4000 }}
                spaceBetween={16}
                slidesPerView={1}
                className="relative"
            >
                {cleanedImages.map((img, i) => (
                    <SwiperSlide key={i}>
                        <div
                            className="w-full aspect-[4/3] rounded-xl overflow-hidden flex items-center justify-center cursor-pointer"
                            onClick={() => openModal(img)}
                        >
                            <Zoom>
                                <Image
                                    isBlurred
                                    src={img}
                                    alt={`Recipe image ${i + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </Zoom>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};
