interface CuisinePageProps {
  params: Promise<{ slug: string[] }>;
}


export default async function CuisinePage({ params }: CuisinePageProps) {
    const { slug } = await params;
  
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