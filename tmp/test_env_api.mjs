import fs from 'fs';
import dns from 'dns/promises';
import https from 'https';
import { createClient } from '@supabase/supabase-js';

async function run() {
  let dnsResult = 'FAIL';
  let httpsResult = 'FAIL';
  let clientResult = 'FAIL';
  let apiResult = 'FAIL';
  let exactError = '';

  try {
    const envFile = fs.readFileSync('.env', 'utf8');
    const env = Object.fromEntries(
      envFile.split('\n')
      .filter(line => line && !line.startsWith('#') && line.includes('='))
      .map(line => {
         const i = line.indexOf('=');
         return [line.slice(0,i).trim(), line.slice(i+1).trim()];
      })
    );

    const SUPABASE_URL = env['VITE_SUPABASE_URL'] || '';
    const SUPABASE_ANON_KEY = env['VITE_SUPABASE_ANON_KEY'] || '';
    const hostname = new URL(SUPABASE_URL).hostname;

    // Test DNS
    try {
      await dns.resolve(hostname);
      dnsResult = 'PASS';
    } catch(e) {
      dnsResult = 'FAIL';
      exactError = `DNS Resolution Error: ${e.message}`;
    }

    // Test HTTPS
    if (dnsResult === 'PASS') {
       try {
         await new Promise((resolve, reject) => {
           const req = https.request(`https://${hostname}`, (res) => resolve(res));
           req.on('error', reject);
           req.end();
         });
         httpsResult = 'PASS';
       } catch(e) {
         httpsResult = 'FAIL';
         if (!exactError) exactError = `HTTPS Error: ${e.message}`;
       }
    } else {
       exactError = `HTTPS Error: getaddrinfo ENOTFOUND ${hostname}`;
    }

    let supabase;
    try {
      supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      clientResult = 'PASS';
    } catch(e) {
      clientResult = 'FAIL';
      if (!exactError) exactError = `Initialization Error: ${e.message}`;
    }

    // API request
    if (clientResult === 'PASS') {
      try {
        const { error } = await supabase.from('sessions').select('*').limit(1);
        if (error) {
           apiResult = 'FAIL';
           if (!exactError) exactError = `API Error: ${error.message}`;
        } else {
           apiResult = 'PASS';
        }
      } catch(e) {
        apiResult = 'FAIL';
        if (!exactError) exactError = `API Request Error: ${e.message}`;
      }
    }

  } catch (e) {
    if (!exactError) exactError = e.message;
  }

  console.log(`DNS: ${dnsResult}`);
  console.log(`HTTPS: ${httpsResult}`);
  console.log(`Supabase client: ${clientResult}`);
  console.log(`API request: ${apiResult}`);
  if (exactError) {
     console.log(`Exact error: ${exactError}`);
  }
}

run();
