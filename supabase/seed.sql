-- ==============================================================================
-- Bikash Baniya Personal Website — Supabase Seed Data
-- ==============================================================================
-- Run this script in the Supabase SQL Editor to populate initial content
-- for Journey Chapters, Poems, Memories/Gallery, and Notebook entries.
-- ==============================================================================

-- 1. Initial Journey Chapters
INSERT INTO journey (
  chapter,
  title,
  slug,
  year,
  institution,
  location,
  short_story,
  full_story,
  display_order,
  is_featured
) VALUES
  (
    'manahari',
    'Manahari',
    'manahari',
    'Early years',
    'Rastriya Rotary School',
    'Manahari, Nepal',
    'The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.',
    'The earliest chapters were shaped by familiar roads, classrooms, and the routines of home. Manahari is where the first sense of belonging was forged—surrounded by green hills, quiet riverbanks, and childhood curiosity.',
    1,
    true
  ),
  (
    'school-years',
    'School Years',
    'school-years',
    '2065–2072',
    'Rastriya Rotary School',
    'Manahari, Nepal',
    'School years were less about a single milestone and more about learning how curiosity grows.',
    'School years were less about a single milestone and more about learning how curiosity grows through morning assemblies, sports, literature, and the warmth of teachers and classmates.',
    2,
    true
  ),
  (
    'see',
    'Secondary School (SEE)',
    'see',
    '2072',
    'Rastriya Rotary School',
    'Manahari, Nepal',
    'An important academic transition, but only one part of a much longer journey.',
    'Completing secondary school in Manahari marked the completion of childhood routines and prepared the foundation for stepping into higher education in the capital.',
    3,
    true
  ),
  (
    'plus-two',
    '+2 College in Kathmandu',
    'plus-two',
    '2072–2074',
    'Kathmandu Model College',
    'Kathmandu, Nepal',
    'The world began to feel a little wider, and the questions became different.',
    'Living in Kathmandu brought busy roads, new academic rigor, wider perspectives, and the beginning of writing verses and capturing everyday moments through the camera.',
    4,
    true
  ),
  (
    'leaving-home',
    'Leaving Home',
    'leaving-home',
    '2074',
    NULL,
    'Kathmandu, Nepal',
    'Eventually the journey moved beyond the places that had always felt familiar.',
    'Saying goodbye to familiar paths, packing bags with books and memories, and preparing to cross borders toward new academic challenges in East Asia.',
    5,
    true
  ),
  (
    'south-korea',
    'South Korea',
    'south-korea',
    '2075–Present',
    NULL,
    'South Korea',
    'A different language, pace, and environment became part of everyday life.',
    'Arriving in South Korea brought the beauty of learning a new language, adapting to university life, navigating subways, and finding solace in late-night writing.',
    6,
    true
  ),
  (
    'still-writing',
    'Present Chapter & Studies',
    'still-writing',
    'Current',
    NULL,
    'South Korea',
    'A continuation in motion; still writing the verses of this chapter.',
    'Continuing undergraduate studies, exploring new horizons, and writing stories that connect Nepal and South Korea across distance and time.',
    7,
    true
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_story = EXCLUDED.short_story,
  full_story = EXCLUDED.full_story,
  year = EXCLUDED.year,
  institution = EXCLUDED.institution,
  location = EXCLUDED.location,
  display_order = EXCLUDED.display_order,
  is_featured = EXCLUDED.is_featured;

-- 2. Initial Poems
INSERT INTO poems (
  title,
  slug,
  language,
  first_line,
  full_poem,
  written_location,
  homepage_featured,
  display_order,
  translations
) VALUES
  (
    'The Road Back',
    'the-road-back',
    'en',
    'Every road leads somewhere, and somewhere is always a place...',
    E'Every road leads somewhere,\nand somewhere is always a place\nyou have not yet been,\nor a place you have left behind.\n\nThe dust of Manahari still clings\nto the soles of my shoes,\neven on the asphalt of Seoul,\neven under neon rain.\n\nWe do not leave places behind;\nwe simply carry them forward,\nfolded into pocket notebooks,\nwritten between the lines.',
    'Seoul, South Korea',
    true,
    1,
    '{"ne": {"title": "फर्किने बाटो", "body": "हरेक बाटो कतै पुर्‍याउँछ,\nर त्यो ठाउँ जहाँ तिमी पुग्छौ\nया त तिमीले नदेखेको ठाउँ हो\nया तिमीले छोडेर आएको घर।"}}'::jsonb
  ),
  (
    'मनाहारी',
    'manahari',
    'ne',
    'मनाहारीको घाँसको मैदानमा...',
    E'मनाहारीको घाँसको मैदानमा\nबिरुवाहरूले बोकेका सपनाहरू\nकोशीको किनारमा\nम बाँच्दैछु —\n\nकुनै मानिसले सोच्दैन\nकि यो सानो ठाउँले\nकति ठूलो सारांश बुझाउँछ\nआफैंमा।\n\nबिहानको हुस्सु र घामको स्पर्शमा\nएउटा सानो बालक दौडिन्थ्यो\nबाटोहरू सम्झँदै\nआकाशलाई हेर्दै।',
    'Manahari, Nepal',
    true,
    2,
    '{}'::jsonb
  ),
  (
    'Ghazal of Belonging',
    'ghazal-of-belonging',
    'en',
    'The river knows no border, it flows where it must.',
    E'The river knows no border, it flows where it must.\nIn foreign rooms at midnight, in quiet words I trust.\n\nA mother speaks in vowels that distance cannot dull,\nHer blessing in the morning, a shadow light and just.\n\nFrom hills of pine and silence to towers of steel and glass,\nI walk between two languages, in ink and wandering dust.\n\nCall me by name or silence, I answer just the same;\nHome is the song we carry, not what we left to rust.',
    'Seoul, South Korea',
    true,
    3,
    '{}'::jsonb
  ),
  (
    'गजल — आधा सपना',
    'aadi-sapana',
    'ne',
    'आधा सपना बाँचेर आधा सपना बोकेर...',
    E'आधा सपना बाँचेर आधा सपना बोकेर\nमनाहारीको बाटोमा बसेको छु —\n\nयादहरूको किताबमा पानाहरू पल्टाउँदै\nपानीको बाटोमा बसेर सपनाहरू सुनाउँछु।\n\nपरदेशको भीडमा पनि आफ्नै धुन खोज्दै\nआँखाभरि सम्झनाका ताराहरू सजाउँछु।',
    'Manahari',
    false,
    4,
    '{}'::jsonb
  ),
  (
    'Small Distances',
    'small-distances',
    'en',
    'Distance is not measured in miles.',
    E'Distance is not measured in miles,\nnor in the time zones that divide\nthe sunset in Kathmandu\nfrom the midnight in Seoul.\n\nIt is measured in the cup of tea\nsteaming alone on the desk,\nand the sudden memory of laughter\nfrom a courtyard seven thousand miles away.',
    'South Korea',
    false,
    5,
    '{}'::jsonb
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  first_line = EXCLUDED.first_line,
  full_poem = EXCLUDED.full_poem,
  written_location = EXCLUDED.written_location,
  homepage_featured = EXCLUDED.homepage_featured,
  display_order = EXCLUDED.display_order,
  translations = EXCLUDED.translations;

-- 3. Initial Memories & Photographs
INSERT INTO memories (
  title,
  description,
  image,
  date,
  location,
  is_featured,
  display_order
) VALUES
  (
    'Morning Light on the Hills',
    'Quiet mornings before the world wakes, looking out across the valley.',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
    '2022-04-12',
    'Manahari, Nepal',
    true,
    1
  ),
  (
    'Seoul Evening Reflections',
    'Lanterns and neon lights casting warm reflections on damp pavements after autumn rain.',
    'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=1200&auto=format&fit=crop',
    '2023-10-18',
    'Seoul, South Korea',
    true,
    2
  ),
  (
    'Classrooms and Books',
    'Desks lined with textbooks, notebooks filled with scribbles, and afternoon sunlight.',
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop',
    '2023-05-04',
    'University Campus',
    true,
    3
  )
ON CONFLICT DO NOTHING;

-- 4. Initial Notebook Entries
INSERT INTO notebook (
  title,
  slug,
  content,
  language,
  date,
  location,
  is_featured
) VALUES
  (
    'The Weight of a Name',
    'weight-of-a-name',
    'In Korean, my name takes a different shape. Sometimes I think it sounds more like a question than an answer. Other times, it sounds like home. Carrying a name across cultures teaches you that identity is not fixed in stone; it is fluid, constantly translating itself.',
    'en',
    '2024-01-15',
    'Seoul, South Korea',
    true
  ),
  (
    'Winter Rice',
    'winter-rice',
    'The rice we ate in winter always seemed to carry the memory of sunlight from a different season. In Manahari, mealtime was communal—shared from large steel plates with family around a warm hearth. I never thought about how much comfort lived in that simple routine until I was eating alone in an apartment seven thousand miles away.',
    'en',
    '2024-03-10',
    'Manahari, Nepal',
    true
  ),
  (
    'अनुवाद र अनुभव',
    'anuvad-ra-anubhuti',
    'अंग्रेजी शब्दहरूले नेपाली मनलाई छोएका छन् — कसरी, केन्द्रबिन्दुमा र किन यसरी? कहिलेकाहीँ दुवै भाषाहरू साथै बाँच्नुपर्ने अनिवार्यता हुन्छ। अनुवाद केवल शब्दको होइन, संवेदना र संस्कृतिको पनि हो।',
    'ne',
    '2024-06-22',
    'South Korea',
    true
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  language = EXCLUDED.language,
  date = EXCLUDED.date,
  location = EXCLUDED.location,
  is_featured = EXCLUDED.is_featured;
