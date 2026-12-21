/**
 * Every reference the lessons cite. Facts in a lesson point here by id, and
 * `npm run check:content` fails if a lesson cites something that isn't listed.
 */
export type SourceKind = "guideline" | "study" | "reference" | "textbook" | "curriculum";

export type Source = {
  title: string;
  org: string;
  year?: string;
  url: string;
  kind: SourceKind;
};

const who = (slug: string) => `https://www.who.int/news-room/fact-sheets/detail/${slug}`;
const elena = (slug: string) => `https://www.who.int/tools/elena/interventions/${slug}`;
const pm = (id: number) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const lpi = (path: string) => `https://lpi.oregonstate.edu/mic/${path}`;
const niddk = (path: string) => `https://www.niddk.nih.gov/health-information/${path}`;

const define = <T extends Record<string, Source>>(s: T) => s;

export const SOURCES = define({
  // Ethiopian guidance and data
  "et-fbdg": { title: "Ethiopia: Food-Based Dietary Guidelines, key messages and food guide", org: "FAO, Ethiopian Public Health Institute", year: "2022", url: "https://www.fao.org/nutrition/education/food-dietary-guidelines/regions/countries/ethiopia/en/", kind: "guideline" },
  "et-dhs": { title: "Ethiopia Mini Demographic and Health Survey 2019, final report", org: "EPHI, Federal Ministry of Health and ICF", year: "2021", url: "https://www.dhsprogram.com/pubs/pdf/FR363/FR363.pdf", kind: "reference" },
  "et-steps": { title: "High blood pressure, hyperglycemia, dyslipidemia and metabolic syndrome in Ethiopia: national STEPS survey 2015", org: "PLoS One", year: "2018", url: pm(29742131), kind: "study" },
  "et-sodium": { title: "Dietary sodium and potassium intake among adults in Addis Ababa", org: "Public Health Nutrition", year: "2021", url: pm(33106202), kind: "study" },
  "et-gi": { title: "Glycemic index and load of selected Ethiopian foods", org: "Journal of Diabetes Research", year: "2019", url: pm(31950066), kind: "study" },
  "et-tef-iron": { title: "Whole wheat flour in injera fermentation degrades phytic acid and triples iron absorption", org: "Journal of Nutrition", year: "2020", url: pm(32805002), kind: "study" },
  "et-tef-soil": { title: "Fermentation and soil contamination of teff: influence on iron intake and bioavailability from injera", org: "Int J Vitam Nutr Res", year: "2017", url: pm(29052470), kind: "study" },
  "et-fast-adults": { title: "Ethiopian Orthodox fasting, weight and body composition: prospective cohort", org: "Scientific Reports", year: "2023", url: pm(37198303), kind: "study" },
  "et-fast-mothers": { title: "Ethiopian Orthodox fasting and lactating mothers in rural Tigray", org: "Int J Environ Res Public Health", year: "2018", url: pm(30126089), kind: "study" },
  "et-fast-children": { title: "Feeding practices and undernutrition in 6–23-month-olds of Orthodox mothers in rural Tigray", org: "Nutrients", year: "2019", url: pm(30634659), kind: "study" },
  "et-taenia": { title: "Taenia saginata taeniosis and cysticercosis in Ethiopia: systematic review and meta-analysis", org: "Parasites & Vectors", year: "2020", url: pm(32727549), kind: "study" },
  "et-brucella": { title: "Human and animal brucellosis in Ethiopia: systematic review and meta-analysis", org: "BMC Public Health", year: "2024", url: pm(39696174), kind: "study" },
  "et-aflatoxin": { title: "Aflatoxin risks in Ethiopia's food supply chain: systematic review", org: "ScientificWorldJournal", year: "2026", url: pm(43032958), kind: "study" },
  "et-hpylori": { title: "Helicobacter pylori in Ethiopia: systematic review and meta-analysis", org: "BMC Gastroenterology", year: "2019", url: pm(30630433), kind: "study" },
  "et-ntd": { title: "Neural tube defects in Ethiopia: systematic review and meta-analysis", org: "Global Pediatric Health", year: "2020", url: pm(32743026), kind: "study" },
  "et-iodine": { title: "Dietary pattern and iodine deficiency among school children in southwest Ethiopia", org: "PLoS One", year: "2019", url: pm(31408495), kind: "study" },
  "et-vitd": { title: "Vitamin D deficiency and overweight among schoolchildren in central Ethiopia", org: "Nutrients", year: "2016", url: pm(27043619), kind: "study" },
  "et-khat": { title: "Undernutrition among khat chewing and non-chewing men in Addis Ababa", org: "Scientific Reports", year: "2024", url: pm(38409396), kind: "study" },
  "et-grasspea": { title: "ABO blood groups, grass pea preparation and neurolathyrism in Ethiopia", org: "Trans R Soc Trop Med Hyg", year: "2002", url: pm(12625154), kind: "study" },
  "et-grasspea-23": { title: "Prevalence of neurolathyrism in grass pea areas of Dawunt District", org: "BMC Neurology", year: "2023", url: pm(37798732), kind: "study" },
  "et-lactase": { title: "Diversity of lactase persistence alleles in Ethiopia", org: "American Journal of Human Genetics", year: "2013", url: pm(23993196), kind: "study" },
  "et-seqota": { title: "Zonal variations in childhood stunting in Ethiopia", org: "Spatial and Spatio-temporal Epidemiology", year: "2026", url: pm(42702482), kind: "study" },
  "et-fortify": { title: "Potential contributions of edible oil and wheat flour fortification in Ethiopia", org: "Ann N Y Acad Sci", year: "2025", url: pm(40961401), kind: "study" },
  "et-anaemia-preg": { title: "Hotspot analysis of anaemia among pregnant women in Ethiopia", org: "BMJ Open", year: "2024", url: pm(39097301), kind: "study" },

  // WHO
  "who-diet": { title: "Healthy diet", org: "World Health Organization", year: "2026", url: who("healthy-diet"), kind: "guideline" },
  "who-obesity": { title: "Obesity and overweight", org: "World Health Organization", year: "2026", url: who("obesity-and-overweight"), kind: "guideline" },
  "who-anaemia": { title: "Anaemia", org: "World Health Organization", url: who("anaemia"), kind: "guideline" },
  "who-activity": { title: "Physical activity recommendations by age", org: "World Health Organization", url: "https://www.who.int/initiatives/behealthy/physical-activity", kind: "guideline" },
  "who-activity-2020": { title: "WHO 2020 guidelines on physical activity and sedentary behaviour", org: "British Journal of Sports Medicine", year: "2020", url: pm(33239350), kind: "guideline" },
  "who-inactivity": { title: "Physical activity", org: "World Health Organization", year: "2026", url: who("physical-activity"), kind: "guideline" },
  "who-diabetes": { title: "Diabetes", org: "World Health Organization", url: who("diabetes"), kind: "guideline" },
  "who-hypertension": { title: "Hypertension", org: "World Health Organization", url: who("hypertension"), kind: "guideline" },
  "who-sodium": { title: "Sodium reduction", org: "World Health Organization", url: who("sodium-reduction"), kind: "guideline" },
  "who-iycf": { title: "Infant and young child feeding", org: "World Health Organization", url: who("infant-and-young-child-feeding"), kind: "guideline" },
  "who-complementary": { title: "Complementary feeding", org: "World Health Organization", url: "https://www.who.int/health-topics/complementary-feeding", kind: "guideline" },
  "who-malnutrition": { title: "Malnutrition", org: "World Health Organization", url: who("malnutrition"), kind: "guideline" },
  "who-foodsafety": { title: "Food safety", org: "World Health Organization", url: who("food-safety"), kind: "guideline" },
  "who-fivekeys": { title: "Five keys to safer food", org: "World Health Organization", url: "https://www.who.int/activities/promoting-safe-food-handling", kind: "guideline" },
  "who-alcohol": { title: "Alcohol", org: "World Health Organization", url: who("alcohol"), kind: "guideline" },
  "who-taenia": { title: "Taeniasis and cysticercosis", org: "World Health Organization", url: who("taeniasis-cysticercosis"), kind: "guideline" },
  "who-brucellosis": { title: "Brucellosis", org: "World Health Organization", url: who("brucellosis"), kind: "guideline" },
  "who-mycotoxins": { title: "Mycotoxins", org: "World Health Organization", url: who("mycotoxins"), kind: "guideline" },
  "who-diarrhoea": { title: "Diarrhoeal disease", org: "World Health Organization", url: who("diarrhoeal-disease"), kind: "guideline" },
  "who-ifa": { title: "Daily iron and folic acid supplementation during pregnancy", org: "WHO eLENA", url: elena("daily-iron-pregnancy"), kind: "guideline" },
  "who-caffeine": { title: "Restricting caffeine intake during pregnancy", org: "WHO eLENA", url: elena("caffeine-pregnancy"), kind: "guideline" },
  "who-sam": { title: "Identification of severe acute malnutrition in children 6–59 months", org: "WHO eLENA", url: elena("sam-identification"), kind: "guideline" },
  "who-sweeteners": { title: "WHO advises not to use non-sugar sweeteners for weight control", org: "World Health Organization", year: "2023", url: "https://www.who.int/news/item/15-05-2023-who-advises-not-to-use-non-sugar-sweeteners-for-weight-control-in-newly-released-guideline", kind: "guideline" },
  "who-glp1": { title: "Global guideline on GLP-1 medicines in treating obesity", org: "World Health Organization", year: "2025", url: "https://www.who.int/news/item/01-12-2025-who-issues-global-guideline-on-the-use-of-glp-1-medicines-in-treating-obesity", kind: "guideline" },
  "who-growth": { title: "Child growth standards", org: "World Health Organization", url: "https://www.who.int/tools/child-growth-standards", kind: "reference" },

  // Reference values and clinical guidance
  "lpi-iron": { title: "Iron", org: "Linus Pauling Institute, Oregon State University", url: lpi("minerals/iron"), kind: "reference" },
  "lpi-zinc": { title: "Zinc", org: "Linus Pauling Institute, Oregon State University", url: lpi("minerals/zinc"), kind: "reference" },
  "lpi-calcium": { title: "Calcium", org: "Linus Pauling Institute, Oregon State University", url: lpi("minerals/calcium"), kind: "reference" },
  "lpi-iodine": { title: "Iodine", org: "Linus Pauling Institute, Oregon State University", url: lpi("minerals/iodine"), kind: "reference" },
  "lpi-a": { title: "Vitamin A", org: "Linus Pauling Institute, Oregon State University", url: lpi("vitamins/vitamin-A"), kind: "reference" },
  "lpi-b12": { title: "Vitamin B12", org: "Linus Pauling Institute, Oregon State University", url: lpi("vitamins/vitamin-B12"), kind: "reference" },
  "lpi-c": { title: "Vitamin C", org: "Linus Pauling Institute, Oregon State University", url: lpi("vitamins/vitamin-C"), kind: "reference" },
  "lpi-d": { title: "Vitamin D", org: "Linus Pauling Institute, Oregon State University", url: lpi("vitamins/vitamin-D"), kind: "reference" },
  "lpi-folate": { title: "Folate", org: "Linus Pauling Institute, Oregon State University", url: lpi("vitamins/folate"), kind: "reference" },
  "efsa-protein": { title: "Dietary reference values for protein", org: "European Food Safety Authority", year: "2012", url: "https://www.efsa.europa.eu/en/press/news/120209", kind: "reference" },
  "efsa-water": { title: "Dietary reference values for fats, carbohydrates, fibre and water", org: "European Food Safety Authority", year: "2010", url: "https://www.efsa.europa.eu/en/press/news/nda100326", kind: "reference" },
  "efsa-caffeine": { title: "Safety of caffeine", org: "European Food Safety Authority", url: "https://www.efsa.europa.eu/en/topics/topic/caffeine", kind: "reference" },
  "usda-fdc": { title: "FoodData Central, SR Legacy", org: "US Department of Agriculture", url: "https://fdc.nal.usda.gov/", kind: "reference" },
  "niddk-diabetes": { title: "Healthy living with diabetes", org: "NIDDK, US National Institutes of Health", url: niddk("diabetes/overview/healthy-living-with-diabetes"), kind: "guideline" },
  "niddk-pregnancy": { title: "Health tips for pregnant women", org: "NIDDK, US National Institutes of Health", url: niddk("weight-management/healthy-eating-physical-activity-for-life/health-tips-for-pregnant-women"), kind: "guideline" },
  "niddk-weight": { title: "Choosing a safe and successful weight-loss program", org: "NIDDK, US National Institutes of Health", url: niddk("weight-management/choosing-a-safe-successful-weight-loss-program"), kind: "guideline" },
  "niddk-ckd": { title: "Healthy eating for adults with chronic kidney disease", org: "NIDDK, US National Institutes of Health", url: niddk("kidney-disease/chronic-kidney-disease-ckd/eating-nutrition"), kind: "guideline" },
  "niddk-celiac": { title: "Eating, diet and nutrition for celiac disease", org: "NIDDK, US National Institutes of Health", url: niddk("digestive-diseases/celiac-disease/eating-diet-nutrition"), kind: "guideline" },
  "niddk-lactose": { title: "Eating, diet and nutrition for lactose intolerance", org: "NIDDK, US National Institutes of Health", url: niddk("digestive-diseases/lactose-intolerance/eating-diet-nutrition"), kind: "guideline" },
  "niddk-ulcer": { title: "Eating, diet and nutrition for peptic ulcers", org: "NIDDK, US National Institutes of Health", url: niddk("digestive-diseases/peptic-ulcers-stomach-ulcers/eating-diet-nutrition"), kind: "guideline" },
  "niddk-ulcer-causes": { title: "Symptoms and causes of peptic ulcers", org: "NIDDK, US National Institutes of Health", url: niddk("digestive-diseases/peptic-ulcers-stomach-ulcers/symptoms-causes"), kind: "guideline" },
  "niddk-hypo": { title: "Low blood glucose (hypoglycemia)", org: "NIDDK, US National Institutes of Health", url: niddk("diabetes/overview/preventing-problems/low-blood-glucose-hypoglycemia"), kind: "guideline" },
  "niddk-remission": { title: "Achieving type 2 diabetes remission through weight loss", org: "NIDDK, US National Institutes of Health", url: niddk("professionals/diabetes-discoveries-practice/achieving-type-2-diabetes-remission-through-weight-loss"), kind: "guideline" },
  "nhs-babyfoods": { title: "Foods to avoid giving babies and young children", org: "National Health Service, UK", url: "https://www.nhs.uk/baby/weaning-and-feeding/foods-to-avoid-giving-babies-and-young-children/", kind: "guideline" },
  "nhs-pregfoods": { title: "Foods to avoid in pregnancy", org: "National Health Service, UK", url: "https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/", kind: "guideline" },
  "nimh-ed": { title: "Eating disorders", org: "US National Institute of Mental Health", url: "https://www.nimh.nih.gov/health/topics/eating-disorders", kind: "guideline" },
  "nhlbi-sleep": { title: "How much sleep is enough", org: "NHLBI, US National Institutes of Health", url: "https://www.nhlbi.nih.gov/health/sleep/how-much-sleep", kind: "guideline" },
  "fda-label": { title: "How to understand and use the nutrition facts label", org: "US Food and Drug Administration", url: "https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label", kind: "guideline" },
  "redcross-blood": { title: "Blood types explained", org: "American Red Cross", url: "https://www.redcrossblood.org/donate-blood/blood-types.html", kind: "reference" },

  // Key studies
  "tea-iron": { title: "A one-hour gap between meal and tea reduces its effect on iron absorption", org: "American Journal of Clinical Nutrition", year: "2017", url: pm(29046302), kind: "study" },
  "drinks-iron": { title: "Inhibition of non-haem iron absorption by polyphenol-containing beverages", org: "British Journal of Nutrition", year: "1999", url: pm(10999016), kind: "study" },
  "mifflin": { title: "A new predictive equation for resting energy expenditure", org: "American Journal of Clinical Nutrition", year: "1990", url: pm(2305711), kind: "study" },
  "dietfits": { title: "Low-fat vs low-carbohydrate diet and 12-month weight loss (DIETFITS)", org: "JAMA", year: "2018", url: pm(29466592), kind: "study" },
  "upf-trial": { title: "Ultra-processed diets cause excess calorie intake and weight gain", org: "Cell Metabolism", year: "2019", url: pm(31105044), kind: "study" },
  "upf-umbrella": { title: "Ultra-processed food exposure and health outcomes: umbrella review", org: "BMJ", year: "2024", url: pm(38418082), kind: "study" },
  "khat-review": { title: "Risks of khat chewing: narrative review", org: "J Family Med Prim Care", year: "2022", url: pm(35309607), kind: "study" },
  "coffee-umbrella": { title: "Coffee consumption and health: umbrella review", org: "BMJ", year: "2017", url: pm(29167102), kind: "study" },
  "dash": { title: "Effects of dietary patterns on blood pressure (DASH)", org: "New England Journal of Medicine", year: "1997", url: pm(9099655), kind: "study" },
  "dash-sodium": { title: "Reduced dietary sodium and the DASH diet (DASH-Sodium)", org: "New England Journal of Medicine", year: "2001", url: pm(11136953), kind: "study" },
  "protein-training": { title: "Protein supplementation and resistance training gains: meta-analysis", org: "British Journal of Sports Medicine", year: "2018", url: pm(28698222), kind: "study" },
  "issn-protein": { title: "ISSN position stand: protein and exercise", org: "J Int Soc Sports Nutr", year: "2017", url: pm(28642676), kind: "guideline" },
  "acsm-nutrition": { title: "Joint position statement: nutrition and athletic performance", org: "ACSM, Academy of Nutrition and Dietetics, Dietitians of Canada", year: "2016", url: pm(26891166), kind: "guideline" },
  "protage": { title: "Optimal dietary protein intake in older people (PROT-AGE)", org: "J Am Med Dir Assoc", year: "2013", url: pm(23867520), kind: "guideline" },
  "sleep-hormones": { title: "Sleep curtailment, leptin, ghrelin, hunger and appetite", org: "Annals of Internal Medicine", year: "2004", url: pm(15583226), kind: "study" },
  "fasting-review": { title: "Effects of Orthodox religious fasting on human health: systematic review", org: "European Journal of Nutrition", year: "2017", url: pm(28856433), kind: "study" },
  "blood-wang-2014": { title: "ABO genotype, 'blood-type' diet and cardiometabolic risk factors", org: "PLoS One", year: "2014", url: pm(24454746), kind: "study" },
  "blood-cusack": { title: "Blood type diets lack supporting evidence: systematic review", org: "American Journal of Clinical Nutrition", year: "2013", url: pm(23697707), kind: "study" },
  "blood-wang-2018": { title: "ABO genotype does not modify the association between the blood-type diet and biomarkers", org: "Journal of Nutrition", year: "2018", url: pm(29659952), kind: "study" },
  "blood-cad": { title: "ABO blood group and coronary artery disease: meta-analysis", org: "Scientific Reports", year: "2016", url: pm(26988722), kind: "study" },
  "mi-review": { title: "Motivational interviewing in managing overweight and obesity: meta-analysis", org: "Annals of Internal Medicine", year: "2022", url: pm(35344379), kind: "study" },

  // Textbooks and curricula
  "text-hawaii": { title: "Human Nutrition, 2nd edition (free textbook)", org: "University of Hawaiʻi at Mānoa", url: "https://pressbooks.oer.hawaii.edu/humannutrition2/", kind: "textbook" },
  "text-openstax": { title: "Nutrition for Nurses (free textbook)", org: "OpenStax, Rice University", url: "https://openstax.org/details/books/nutrition", kind: "textbook" },
  "text-anatomy": { title: "Anatomy and Physiology 2e (free textbook)", org: "OpenStax, Rice University", url: "https://openstax.org/details/books/anatomy-and-physiology-2e", kind: "textbook" },
  "harvard-source": { title: "The Nutrition Source", org: "Harvard T.H. Chan School of Public Health", url: "https://nutritionsource.hsph.harvard.edu/", kind: "reference" },
  "cur-bdu": { title: "BSc in Applied Human Nutrition, course breakdown", org: "Bahir Dar University", url: "https://bdu.edu.et/fcfe/sites/default/files/2025-01/BSc%20in%20applied%20human%20nutrition%20syllabus.pdf", kind: "curriculum" },
  "cur-davis": { title: "Nutrition Science, Bachelor of Science", org: "University of California, Davis", url: "https://catalog.ucdavis.edu/departments-programs-degrees/nutrition/nutrition-science-bs/", kind: "curriculum" },
  "cur-psu": { title: "Nutritional Sciences, B.S.", org: "Penn State University", url: "https://bulletins.psu.edu/undergraduate/colleges/health-human-development/nutritional-sciences-bs", kind: "curriculum" },
});

export type SourceId = keyof typeof SOURCES;
