/**
 * JsonLd — Renders JSON-LD structured data as a <script> tag.
 * Usage: <JsonLd data={softwareSchema} />
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
