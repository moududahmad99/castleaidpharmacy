import fs from 'fs';
import path from 'path';

const logoPath = 'public/logo.png';
const templatePath = 'C:/Users/Moudud Ahmad/.gemini/antigravity/brain/bea154d0-b9ea-4c70-88a4-0d35e07a5b37/email_template.html';

console.log('--- Restoring Logo Script ---');

try {
  if (!fs.existsSync(logoPath)) {
    console.error('ERROR: Logo file not found.');
    process.exit(1);
  }

  // Read Logo
  const logoBuffer = fs.readFileSync(logoPath);
  const base64Logo = logoBuffer.toString('base64');
  const dataUri = `data:image/png;base64,${base64Logo}`;

  let template = fs.readFileSync(templatePath, 'utf8');

  // Target the text logo div we placed in the "clean" version
  // <div class="logo-text">Castle<span>Aid</span></div>
  const targetRegex = /<div class="logo-text">Castle<span>Aid<\/span><\/div>/;

  if (targetRegex.test(template)) {
    // Replace with the Image
    const imgTag = `<img src="${dataUri}" alt="CastleAid" style="display: block; width: 180px; height: auto; margin: 0 auto; border: 0;">`;

    const updatedTemplate = template.replace(targetRegex, imgTag);

    fs.writeFileSync(templatePath, updatedTemplate);
    console.log('SUCCESS: Logo restored to template.');
  } else {
    console.error('ERROR: Could not find <div class="logo-text">...</div> to replace.');
    // Debug
    console.log('First 500 chars:', template.substring(0, 500));
    process.exit(1);
  }

} catch (err) {
  console.error('FATAL ERROR:', err);
  process.exit(1);
}
