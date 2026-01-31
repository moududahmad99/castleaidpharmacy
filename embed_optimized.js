import fs from 'fs';

// Specific paths
const logoPath = 'C:/Users/Moudud Ahmad/.gemini/antigravity/brain/bea154d0-b9ea-4c70-88a4-0d35e07a5b37/uploaded_media_1769799070247.png';
const templatePath = 'C:/Users/Moudud Ahmad/.gemini/antigravity/brain/bea154d0-b9ea-4c70-88a4-0d35e07a5b37/email_template.html';

console.log('--- Embedding Optimized Logo ---');

try {
  if (!fs.existsSync(logoPath)) {
    console.error('ERROR: Optimized logo file not found at:', logoPath);
    process.exit(1);
  }

  // 1. Read the new small logo
  const logoBuffer = fs.readFileSync(logoPath);
  const base64Logo = logoBuffer.toString('base64');
  const dataUri = `data:image/png;base64,${base64Logo}`;

  console.log(`Logo Size: ${logoBuffer.length} bytes (Base64 approx ${base64Logo.length} chars)`);

  // 2. Read the template
  let template = fs.readFileSync(templatePath, 'utf8');

  // 3. Construct the new Image Tag
  const newImgTag = `<img src="${dataUri}" alt="CastleAid" style="display: block; width: 180px; height: auto; margin: 0 auto; border: 0;">`;

  // 4. Find and Replace
  // We need to match the EXISTING logo, which might be the huge base64 image OR the text placeholder.
  // We will try to match the IMG tag first (from previous step).
  // Regex: Match <img ... alt="CastleAid" ... >
  const imgRegex = /<img src="data:image\/png;base64,[\s\S]*?" alt="CastleAid"[^>]*>/;

  // Backup Regex: Match the text div (if we reverted)
  const textRegex = /<div class="logo-text">Castle<span>Aid<\/span><\/div>/;

  if (imgRegex.test(template)) {
    console.log('Found existing image tag. Replacing...');
    template = template.replace(imgRegex, newImgTag);
  } else if (textRegex.test(template)) {
    console.log('Found text placeholder. Replacing...');
    template = template.replace(textRegex, newImgTag);
  } else {
    console.error('ERROR: Could not find a logo placeholder to replace.');
    // Debug output to help
    console.log(template.substring(0, 500));
    process.exit(1);
  }

  // 5. Write back
  fs.writeFileSync(templatePath, template);
  console.log('SUCCESS: Optimized logo embedded.');

} catch (err) {
  console.error('FATAL ERROR:', err);
  process.exit(1);
}
