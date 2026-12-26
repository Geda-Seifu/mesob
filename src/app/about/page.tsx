import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { SOURCES } from "@/content/sources";

export const metadata: Metadata = { title: "How the course was built" };

const MAP = [
  ["Introduction to Human Nutrition; Critical Thinking", "Foundations"],
  ["Human Anatomy and Physiology; Nutritional Biochemistry; Nutritional Metabolism", "Digestion, Energy, Metabolism, The nutrients"],
  ["Food Chemistry; Food Hygiene and Safety; Food Processing and Fortification", "The Ethiopian table; Public health"],
  ["Nutrition throughout the Life Cycle; Maternal, Infant and Child Nutrition", "Nutrition through life"],
  ["Sports Nutrition", "Exercise, Sports nutrition"],
  ["Women's and men's health (added for this course)", "Women, men and the monthly cycle"],
  ["Nutritional Assessment; Diet Therapy I and II; Clinical Attachment", "Nutrition in illness"],
  ["Community and Public Health Nutrition; Food and Nutrition Security; Programme Planning", "Public health and food security"],
  ["Nutrition Education and Counseling", "Helping people change"],
  ["Nutritional Epidemiology; Biostatistics; Research Methods; Senior Research Project", "How to judge a health claim; The numbers inside a study"],
];

export default function Page() {
  return (
    <div className="wrap [&>section]:max-w-4xl text-lg [&_section]:mt-14 [&_section_p]:mt-4">
      <PageHead title="How the course was built">
        <p>What it is based on, how facts were checked, and what it can&apos;t do for you.</p>
      </PageHead>
      <section className="!mt-0">
        <h2 className="title-md">The order follows a degree</h2>
        <p>
          The backbone is the four-year <a className="link" href={SOURCES["cur-bdu"].url}>BSc in Applied Human Nutrition at Bahir Dar University</a>,
          compared with nutrition degrees at <a className="link" href={SOURCES["cur-davis"].url}>UC Davis</a> and{" "}
          <a className="link" href={SOURCES["cur-psu"].url}>Penn State</a>. All build the same way: biology and chemistry first, then
          nutrients and metabolism, the life cycle, clinical and community nutrition, and research.
        </p>
        <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="How university courses map to lessons">
          <table className="w-full min-w-[34rem] text-left text-base">
            <thead><tr><th scope="col" className="border-ink border-b-2 py-2 pr-6">Bahir Dar University courses</th><th scope="col" className="border-ink border-b-2 py-2">Where it is here</th></tr></thead>
            <tbody>{MAP.map(([a, b]) => <tr key={a} className="border-b"><td className="py-3 pr-6">{a}</td><td className="py-3 font-medium">{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p>A degree has far more chemistry, laboratory work and supervised practice with patients than this course does.</p>
      </section>
      <section>
        <h2 className="title-md">How facts were checked</h2>
        <p>
          Numbers and recommendations come from WHO, FAO and Ethiopia&apos;s dietary guidelines, national surveys, health institutes, and
          studies indexed in PubMed. For most studies, the abstract was read rather than the full paper. Textbook references point to a whole book and support standard teaching points, so they are the least precise. Points of general knowledge, and
          practical tips about local cooking, carry no reference number.
        </p>
        <p>
          Nutrient values are from the US Department of Agriculture&apos;s database, because Ethiopia&apos;s own food composition table is being updated.
          They are for plain cooked foods. A wot with oil will be higher in energy.
        </p>
        <p>The lessons were researched and written with the help of AI in December 2026. They have not yet been reviewed by a registered dietitian or doctor. If you are one and find a mistake, please say so.</p>
      </section>
      <section>
        <h2 className="title-md">About the videos</h2>
        <p>
          Videos were chosen by topic, and mostly by who made them: universities, hospitals, UN agencies, and established science educators. They
          belong to their creators and play from YouTube. They were not watched from start to finish and checked line by line. If a video and a lesson
          disagree, follow the lesson&apos;s references. Good Amharic nutrition videos from institutions are still rare, so those come partly from individual doctors and media channels.
        </p>
      </section>
      <section>
        <h2 className="title-md">Who made it</h2>
        <p>Mesob is made by <a className="link" href="https://nezira.work" target="_blank" rel="noreferrer">nezira.work</a>.</p>
      </section>
      <section>
        <h2 className="title-md">Will this make me an expert?</h2>
        <p>
          It can give you broad, solid knowledge and good habits of evidence. To treat patients or call yourself a dietitian you need an accredited
          degree, supervised practice and registration. To go deeper for free, read <a className="link" href={SOURCES["text-hawaii"].url}>Human Nutrition</a> and{" "}
          <a className="link" href={SOURCES["text-openstax"].url}>Nutrition for Nurses</a> alongside the lessons.
        </p>
      </section>
    </div>
  );
}
