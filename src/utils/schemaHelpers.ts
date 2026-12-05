export interface HospitalPostalMeta {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  image: string;
  telephone: string;
}

const DOMAIN = "https://www.nadwahealthcare.com";
const DEFAULT_TELEPHONE = "+91-96485-78320";

const HOSPITAL_POSTAL_DIRECTORY: Record<string, Omit<HospitalPostalMeta, "addressCountry" | "telephone">> = {
  "medanta-the-medicity": {
    streetAddress: "CH Baktawar Singh Road, Sector 38",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122001",
    image: `${DOMAIN}/images/hospitals/medanta-the-medicity.webp`,
  },
  "sanar-international-hospital": {
    streetAddress: "Golf Course Road, Sector 53",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122002",
    image: `${DOMAIN}/images/hospitals/sanar-international-hospital.webp`,
  },
  "fortis-memorial-research-institute": {
    streetAddress: "Sector 44, Opposite HUDA City Centre",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122002",
    image: `${DOMAIN}/images/hospitals/fortis-memorial-research-institute.webp`,
  },
  "artemis-hospital-gurugram": {
    streetAddress: "Sector 51",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122001",
    image: `${DOMAIN}/images/hospitals/artemis-hospital.webp`,
  },
  "indraprastha-apollo-hospitals": {
    streetAddress: "Sarita Vihar, Delhi Mathura Road",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110076",
    image: `${DOMAIN}/images/hospitals/indraprastha-apollo-hospitals.webp`,
  },
  "max-super-speciality-hospital-saket": {
    streetAddress: "1, 2, Press Enclave Road, Saket",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110017",
    image: `${DOMAIN}/images/hospitals/max-super-speciality.webp`,
  },
  "manipal-hospital-dwarka": {
    streetAddress: "Sector 6, Dwarka",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110075",
    image: `${DOMAIN}/images/hospitals/manipal-hospital-dwarka.webp`,
  },
  "fortis-escorts-heart-institute": {
    streetAddress: "Okhla Road, Sukhdev Vihar",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110025",
    image: `${DOMAIN}/images/hospitals/fortis-escorts-heart-institute.webp`,
  },
  "jaypee-hospital-noida": {
    streetAddress: "Sector 128, Noida-Greater Noida Expressway",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201304",
    image: `${DOMAIN}/images/hospitals/jaypee-hospital.webp`,
  },
  "amrita-hospital-faridabad": {
    streetAddress: "Mata Amritanandamayi Marg, Sector 88",
    addressLocality: "Faridabad",
    addressRegion: "Haryana",
    postalCode: "121002",
    image: `${DOMAIN}/images/hospitals/amrita-hospital.webp`,
  },
};

export function toAbsoluteImageUrl(imgPath: string): string {
  if (!imgPath) return `${DOMAIN}/images/brand-logo-square.png`;
  return imgPath.startsWith("http")
    ? imgPath
    : `${DOMAIN}${imgPath.startsWith("/") ? imgPath : `/${imgPath}`}`;
}

export function getHospitalPostalMeta(
  hospitalSlug: string,
  fallbackCity?: string,
  fallbackStreet?: string,
  fallbackImage?: string
): HospitalPostalMeta {
  const known = HOSPITAL_POSTAL_DIRECTORY[hospitalSlug];
  if (known) {
    return {
      ...known,
      addressCountry: "IN",
      telephone: DEFAULT_TELEPHONE,
    };
  }

  const city = fallbackCity || "New Delhi";
  const region =
    city === "Gurugram" || city === "Faridabad"
      ? "Haryana"
      : city === "Noida"
      ? "Uttar Pradesh"
      : "Delhi";
  const postalCode =
    city === "Gurugram"
      ? "122001"
      : city === "Faridabad"
      ? "121002"
      : city === "Noida"
      ? "201304"
      : "110025";

  return {
    streetAddress: fallbackStreet || `${city}, Delhi NCR`,
    addressLocality: city,
    addressRegion: region,
    postalCode,
    addressCountry: "IN",
    image: fallbackImage ? toAbsoluteImageUrl(fallbackImage) : `${DOMAIN}/og-image.jpg`,
    telephone: DEFAULT_TELEPHONE,
  };
}

export interface PhysicianSchemaInput {
  name: string;
  jobTitle: string;
  medicalSpecialty: string;
  description: string;
  url: string;
  image: string;
  hospitalName: string;
  hospitalSlug: string;
  city: string;
  awards?: string[];
  faqs?: Array<{ question: string; answer: string }>;
}

/**
 * Builds a Semrush/Google-compliant Schema.org Physician (+ optional FAQPage) JSON-LD object.
 * Ensures Physician and its nested worksFor Hospital always include valid image, telephone, and PostalAddress.
 */
export function buildPhysicianSchema(input: PhysicianSchemaInput) {
  const hospMeta = getHospitalPostalMeta(input.hospitalSlug, input.city);
  const addressObj = {
    "@type": "PostalAddress",
    "streetAddress": hospMeta.streetAddress,
    "addressLocality": hospMeta.addressLocality,
    "addressRegion": hospMeta.addressRegion,
    "postalCode": hospMeta.postalCode,
    "addressCountry": hospMeta.addressCountry,
  };

  const physicianObj: Record<string, unknown> = {
    "@type": "Physician",
    "name": input.name,
    "jobTitle": input.jobTitle,
    "medicalSpecialty": input.medicalSpecialty,
    "description": input.description,
    "url": input.url,
    "image": toAbsoluteImageUrl(input.image),
    "telephone": hospMeta.telephone,
    "address": addressObj,
    "worksFor": {
      "@type": "Hospital",
      "name": input.hospitalName,
      "url": `${DOMAIN}/hospitals/${input.hospitalSlug}`,
      "image": hospMeta.image,
      "telephone": hospMeta.telephone,
      "address": addressObj,
    },
    ...(input.awards && input.awards.length > 0 ? { "award": input.awards } : {}),
  };

  if (input.faqs && input.faqs.length > 0) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        physicianObj,
        {
          "@type": "FAQPage",
          "mainEntity": input.faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer,
            },
          })),
        },
      ],
    };
  }

  return {
    "@context": "https://schema.org",
    ...physicianObj,
  };
}
