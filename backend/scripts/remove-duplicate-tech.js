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

async function cleanDuplicates() {
  console.log('--- Cleaning Duplicate Stack Items in Supabase ---');
  const { data: techs, error } = await supabase.from('technologies').select('*');
  if (error) {
    console.error('Error fetching technologies:', error.message);
    return;
  }

  console.log(`Initial total records: ${techs.length}`);

  const seen = new Map();
  const duplicateIdsToDelete = [];

  techs.forEach((item) => {
    const key = item.name.trim().toLowerCase();
    if (seen.has(key)) {
      // Duplicate found! Keep the one with icon_url or earlier created_at, mark this extra one for deletion
      const existing = seen.get(key);
      if (!existing.icon_url && item.icon_url) {
        duplicateIdsToDelete.push(existing.id);
        seen.set(key, item);
      } else {
        duplicateIdsToDelete.push(item.id);
      }
    } else {
      seen.set(key, item);
    }
  });

  console.log(`Found ${duplicateIdsToDelete.length} duplicate items to delete:`, duplicateIdsToDelete);

  if (duplicateIdsToDelete.length > 0) {
    for (const id of duplicateIdsToDelete) {
      const { error: delErr } = await supabase.from('technologies').delete().eq('id', id);
      if (delErr) console.error(`Failed to delete duplicate ID ${id}:`, delErr.message);
    }
  }

  const { data: finalTechs } = await supabase.from('technologies').select('*');
  console.log(`\n✅ Cleaned up! Remaining unique technologies in Supabase: ${finalTechs ? finalTechs.length : 0}`);
  console.log(finalTechs.map((t) => `${t.name} (${t.category})`));
}

cleanDuplicates();
