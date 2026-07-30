export default function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",

          "@type": "Organization",

          name: "PdfNep",

          url: "https://pdfnep.com",

          logo: "https://pdfnep.com/logo.png",
        }),
      }}
    />
  );
}