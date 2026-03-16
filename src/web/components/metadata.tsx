import siteConfig from "../../../website.config.json";

export function Metadata() {
	const title = "Taverna Xarama Meteora | Best Restaurant in Kastraki & Kalambaka Since 1982";
	const description = "Taverna Xarama — the best family-run Greek taverna in Kastraki, Meteora since 1982. Authentic grilled lamb chops, souvlaki & traditional Greek cuisine. Top-rated restaurant near Meteora monasteries in Kalambaka. Reserve your table today!";
	const keywords = "restaurants in meteora, restaurants in kalambaka, restaurants in kastraki, tavernas meteora, tavernas kalambaka, tavernas kastraki, best taverna near me, best restaurant near me, best restaurant meteora, best taverna kastraki, best taverna kalambaka, Greek food Meteora, traditional Greek grill, souvlaki Meteora, lamb chops Greece, where to eat Meteora, where to eat Kalambaka, where to eat Kastraki, family restaurant Kalambaka, Kastraki dining, Meteora monasteries restaurant, taverna near Meteora monasteries, εστιατόρια Μετέωρα, ταβέρνες Καλαμπάκα, ταβέρνες Καστράκι, ψητοπωλείο Μετέωρα, φαγητό Καλαμπάκα, Taverna Xarama, Charama Tavern Kastraki";
	const url = siteConfig.url || "https://tavernaxaramameteora.gr";
	const ogImage = `${url}/og-image.jpg`;

	return (
		<>
			<title>{title}</title>
			<meta name="description" content={description} />
			<meta name="keywords" content={keywords} />
			<meta name="author" content="Taverna Xarama Meteora" />
			<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
			<meta name="language" content="English" />
			<meta name="revisit-after" content="3 days" />
			
			{/* Geo Tags */}
			<meta name="geo.region" content="GR-42" />
			<meta name="geo.placename" content="Kastraki, Kalambaka, Meteora, Thessaly, Greece" />
			<meta name="geo.position" content="39.7136;21.6282" />
			<meta name="ICBM" content="39.7136, 21.6282" />

			{/* Open Graph */}
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			<meta property="og:image" content={ogImage} />
			<meta property="og:url" content={url} />
			<meta property="og:type" content="restaurant" />
			<meta property="og:locale" content="en_US" />
			<meta property="og:locale:alternate" content="el_GR" />
			<meta property="og:site_name" content="Taverna Xarama Meteora" />

			{/* Twitter */}
			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:site" content="@tavernaxaramameteora" />
			<meta name="twitter:title" content={title} />
			<meta name="twitter:description" content={description} />
			<meta name="twitter:image" content={ogImage} />

			{/* Theme */}
			<meta name="theme-color" content={siteConfig.themeColor} />
			<meta name="msapplication-TileColor" content={siteConfig.themeColor} />
			
			{/* Canonical */}
			<link rel="canonical" href={`${url}/`} />
		</>
	);
}
