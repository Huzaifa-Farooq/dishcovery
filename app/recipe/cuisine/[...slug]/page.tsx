interface CuisinePageProps {
  params: { slug?: string[] };
}


export default function CuisinePage({ params }: CuisinePageProps) {
    const slug = params.slug || [];
  
    // hierarchy
    const region = slug[0] || "";
    const subregion = slug[1] || "";
    const country = slug[2] || "";

    return (
        <div>
            {region}
            {subregion}
            {country}
        </div>
    )
}