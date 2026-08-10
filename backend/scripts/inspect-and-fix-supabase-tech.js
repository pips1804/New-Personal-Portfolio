const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  console.log('--- Testing Insert into Supabase (without is_featured) ---');
  const testPayload = {
    name: 'React (Test)',
    category: 'frontend',
    proficiency: 5,
    order_index: 99
  };
  const { data: insData, error: insErr } = await supabase
    .from('technologies')
    .insert(testPayload)
    .select();

  if (insErr) {
    console.error('Supabase Insert Failed:', insErr);
  } else {
    console.log('Supabase Insert Succeeded:', insData);
    if (insData && insData[0]?.id) {
      await supabase.from('technologies').delete().eq('id', insData[0].id);
      console.log('Cleaned up test record.');
    }
  }
}

main();
