import fs from 'fs';
import { createClient } from '@supabase/supabase-js';
import { fileURLToPath } from 'url';

const envFile = fs.readFileSync('.env', 'utf8');
const env = Object.fromEntries(
  envFile.split('\n')
  .filter(line => line && !line.startsWith('#') && line.includes('='))
  .map(line => {
     const i = line.indexOf('=');
     return [line.slice(0,i).trim(), line.slice(i+1).trim()];
  })
);

const SUPABASE_URL = env['VITE_SUPABASE_URL'];
const SUPABASE_ANON_KEY = env['VITE_SUPABASE_ANON_KEY'];

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) throw new Error("Missing Supabase config");

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function runTests() {
  console.log("=== STARTING SECURITY VERIFICATION ===");
  
  // 1. Verify Unauthenticated Access (TEST 4)
  console.log("\\nTesting TEST 4 (Unauthenticated Logged-out Access)...");
  const { data: anonData, error: anonError } = await supabase.from('sessions').select('*').limit(1);
  if (anonError) {
    console.log("Anon Error:", anonError.message);
  } else {
    console.log("Anon Data (Expected 0 rows if RLS is on):", anonData?.length, "rows");
  }

  // 2. Try to Sign Up User A (TEST 1)
  console.log("\\nTesting TEST 1 (User A Auth & UUID)...");
  const emailA = `testA_${Date.now()}@example.com`;
  const pass = "SecurePass123!45";
  
  const { data: authA, error: errA } = await supabase.auth.signUp({ email: emailA, password: pass });
  if (errA || !authA.user) {
    console.log("User A Auth Error:", errA?.message);
    return;
  }
  console.log("User A Created and received real UUID:", authA.user.id);
  
  // Test User A session isolation (TEST 2)
  console.log("\\nTesting TEST 2 (User A Session Isolation)...");
  const sessionA_ID = "test-session-A-" + Date.now();
  console.log("User A creating their own session...");
  const { error: insertErrA } = await supabase.from('sessions').insert({
    id: sessionA_ID,
    user_id: authA.user.id,
    title: "User A Test Session"
  });
  
  if (insertErrA) {
    console.log("User A Insert Error:", insertErrA.message);
  } else {
    console.log("User A Session created successfully.");
  }
  
  const { data: readA1 } = await supabase.from('sessions').select('*').eq('id', sessionA_ID);
  console.log("User A can read own session:", readA1?.length === 1 ? "SUCCESS" : "FAILED");
  
  const { error: updateErrA } = await supabase.from('sessions').update({ title: "Updated by A" }).eq('id', sessionA_ID);
  console.log("User A can update own session:", !updateErrA ? "SUCCESS" : "FAILED", updateErrA?.message || "");

  // 3. Try to Sign Up User B (TEST 3)
  console.log("\\nTesting TEST 3 (User B Isolation)...");
  const emailB = `testB_${Date.now()}@example.com`;
  
  const { data: authB, error: errB } = await supabase.auth.signUp({ email: emailB, password: pass });
  if (errB || !authB.user) {
    console.log("User B Auth Error:", errB?.message);
    return;
  }
  console.log("User B Created with UUID:", authB.user.id);
  
  // User B tries to read User A's session
  const { data: readB, error: readBErr } = await supabase.from('sessions').select('*').eq('id', sessionA_ID);
  console.log("User B Read User A Session (Expected 0 rows):", readB?.length, "rows", readBErr ? "Error: " + readBErr.message : "");
  
  // User B tries to update User A's session
  const { data: updateB, error: updateBErr } = await supabase.from('sessions').update({ title: "Hacked by B!" }).eq('id', sessionA_ID).select();
  console.log("User B Update User A Session (Expected 0 rows affected):", updateB?.length, "rows", updateBErr ? "Error: " + updateBErr.message : "");
  
  // User B tries to delete User A's session
  const { error: deleteBErr } = await supabase.from('sessions').delete().eq('id', sessionA_ID);
  if (deleteBErr) {
    console.log("User B Delete Error:", deleteBErr.message);
  } else {
    console.log("User B Delete command processed (Expected to quietly delete 0 rows).");
  }
  
  // Verify User B can create their own session
  const sessionB_ID = "test-session-B-" + Date.now();
  const { error: insertErrB } = await supabase.from('sessions').insert({
    id: sessionB_ID,
    user_id: authB.user.id,
    title: "User B Test Session"
  });
  console.log("User B can create own session:", !insertErrB ? "SUCCESS" : "FAILED", insertErrB ? insertErrB.message : "");

  // Switch back to User A to ensure B didn't delete A's session
  console.log("\\nSwitching back to User A to verify session intact...");
  await supabase.auth.signOut();
  await supabase.auth.signInWithPassword({ email: emailA, password: pass });
  const { data: readA2, error: readA2Err } = await supabase.from('sessions').select('*').eq('id', sessionA_ID);
  
  if (readA2 && readA2.length > 0) {
     console.log("User A Session is still intact (RLS successfully defended against User B deletion/mutation). Title:", readA2[0].title);
  } else {
     console.log("WARNING: User A session was successfully deleted by User B!");
  }
  
  // Test User A deleting their own session
  const { error: deleteA } = await supabase.from('sessions').delete().eq('id', sessionA_ID);
  console.log("User A can delete own session:", !deleteA ? "SUCCESS" : "FAILED", deleteA ? deleteA.message : "");

  console.log("\\n=== SECURITY VERIFICATION COMPLETE ===");
}

runTests().catch(console.error);
