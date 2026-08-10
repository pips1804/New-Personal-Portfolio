const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const techItems = [
  { name: 'React', category: 'frontend', is_featured: true, order_index: 0 },
  { name: 'Tailwind CSS', category: 'frontend', is_featured: true, order_index: 1 },
  { name: 'Vue.js', category: 'frontend', is_featured: true, order_index: 2 },
  { name: 'Bootstrap', category: 'frontend', is_featured: false, order_index: 3 },
  { name: 'HTML', category: 'frontend', is_featured: false, order_index: 4 },
  { name: 'CSS', category: 'frontend', is_featured: false, order_index: 5 },
  { name: 'JavaScript', category: 'frontend', is_featured: false, order_index: 6 },
  { name: 'TypeScript', category: 'frontend', is_featured: true, order_index: 7 },
  
  { name: 'Python', category: 'backend', is_featured: true, order_index: 8 },
  { name: 'PHP', category: 'backend', is_featured: true, order_index: 9 },
  { name: 'C#', category: 'backend', is_featured: true, order_index: 10 },
  { name: 'Node.js', category: 'backend', is_featured: false, order_index: 11 },

  { name: 'MySQL', category: 'database', is_featured: true, order_index: 12 },
  { name: 'Firebase', category: 'database', is_featured: true, order_index: 13 },
  { name: 'SQLite', category: 'database', is_featured: false, order_index: 14 },
  { name: 'Supabase', category: 'database', is_featured: false, order_index: 15 },

  { name: 'Git', category: 'tools', is_featured: true, order_index: 16 },
  { name: 'Antigravity', category: 'tools', is_featured: true, order_index: 17 },
  { name: 'Github', category: 'tools', is_featured: true, order_index: 18 },
  { name: 'Unity', category: 'tools', is_featured: false, order_index: 19 },
  { name: 'VS Code', category: 'tools', is_featured: false, order_index: 20 },
  { name: 'Cursor', category: 'tools', is_featured: false, order_index: 21 },

  { name: 'Open AI', category: 'artificial intelligence', is_featured: false, order_index: 22 },
  { name: 'Claude', category: 'artificial intelligence', is_featured: false, order_index: 23 },
  { name: 'Gemini', category: 'artificial intelligence', is_featured: false, order_index: 24 }
];

async function sync() {
  console.log('--- Syncing All Technologies to Supabase ---');
  let successCount = 0;

  for (const item of techItems) {
    // Check if item already exists by name
    const { data: existing } = await supabase
      .from('technologies')
      .select('id')
      .ilike('name', item.name)
      .maybeSingle();

    if (existing?.id) {
      // Update
      const payload = { ...item, updated_at: new Date().toISOString() };
      let { error } = await supabase.from('technologies').update(payload).eq('id', existing.id);
      if (error && (error.code === 'PGRST204' || error.message?.includes('is_featured'))) {
        delete payload.is_featured;
        ({ error } = await supabase.from('technologies').update(payload).eq('id', existing.id));
      }
      if (!error) successCount++;
    } else {
      // Insert
      const payload = { ...item, proficiency: 5 };
      let { error } = await supabase.from('technologies').insert(payload);
      if (error && (error.code === 'PGRST204' || error.message?.includes('is_featured'))) {
        delete payload.is_featured;
        ({ error } = await supabase.from('technologies').insert(payload));
      }
      if (!error) successCount++;
      else console.error(`Failed to insert ${item.name}:`, error.message);
    }
  }

  const { data: finalRecords } = await supabase.from('technologies').select('*');
  console.log(`\n✅ Successfully synced! Total records now in Supabase technologies table: ${finalRecords ? finalRecords.length : 0}`);
}

sync();
