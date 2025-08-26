const sharp = require("sharp");

async function compressImage(inputPath, outputPath, quality = 80, width = 800) {
  try {
    await sharp(inputPath)
      .resize({ width })
      .jpeg({ quality, mozjpeg: true })
      .toFile(outputPath);
    return outputPath;
  } catch (error) {
    console.error("Şəkil sıxışdırma xətası:", error);
    return null;
  }
}

module.exports = compressImage;