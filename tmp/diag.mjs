import dns from 'dns/promises';
import https from 'https';

async function diagnose() {
  const url = 'krcihrvjnjznmscnfdji.supabase.co';
  
  console.log(`\nA. Environment URL loaded: ${url}`);
  
  try {
    const addresses = await dns.resolve(url);
    console.log(`B. DNS resolution: PASS (${addresses.join(', ')})`);
  } catch (err) {
    console.log(`B. DNS resolution: FAIL (${err.code})`);
  }
  
  console.log(`C. HTTPS connectivity: Checking...`);
  const req = https.request(`https://${url}`, (res) => {
    console.log(`C. HTTPS connectivity: PASS (Status: ${res.statusCode})`);
  });
  
  req.on('error', (e) => {
    console.log(`C. HTTPS connectivity: FAIL (${e.message})`);
  });
  
  req.end();
}

diagnose().catch(console.error);
