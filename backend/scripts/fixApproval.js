/**
 * One-time fix script: approve all Student / Faculty / Admin users
 * that were registered before the isApproved bug was fixed.
 *
 * Run with:  node scripts/fixApproval.js
 */

require('dotenv').config({ path: __dirname + '/../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');

async function fixApproval() {
  let uri = process.env.MONGO_URI;

  // If using mongodb-memory-server (localhost) warn the user
  if (uri && uri.includes('localhost')) {
    console.log('\n⚠️  WARNING: Your MONGO_URI points to localhost.');
    console.log('   The app uses an in-memory database (mongodb-memory-server).');
    console.log('   Data is wiped every time the server restarts, so this script');
    console.log('   cannot patch those in-memory records.\n');
    console.log('   ✅  The correct fix is already done in the code:');
    console.log('       New registrations will always get the correct isApproved value.');
    console.log('       Simply re-register your test accounts and they will work fine.\n');
    process.exit(0);
  }

  await mongoose.connect(uri);
  console.log('✅  Connected to MongoDB');

  const result = await User.updateMany(
    { role: { $in: ['Student', 'Faculty', 'Admin'] }, isApproved: false },
    { $set: { isApproved: true } }
  );

  console.log(`✅  Fixed ${result.modifiedCount} user(s) — set isApproved: true`);

  await mongoose.disconnect();
  process.exit(0);
}

fixApproval().catch((err) => {
  console.error('❌  Error:', err.message);
  process.exit(1);
});
