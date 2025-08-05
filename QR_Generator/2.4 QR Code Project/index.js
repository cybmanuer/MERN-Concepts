import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

// Prompt the user for a URL
inquirer
  .prompt([
    {
      message: "Enter your URL: ",
      name: "URL", // This matches the key in the answers object
    },
  ])
  .then((answers) => {
    const url = answers.URL; // Access the user-provided URL
    const qr_svg = qr.image(url, { type: "png" });
    const outputPath = "public/QR_img.png";

    // Save the QR code as an image in the public folder
    qr_svg.pipe(fs.createWriteStream(outputPath));

    // console.log(`QR Code generated and saved at ${outputPath}`);
  })
  .catch((error) => {
    if (error.isTtyError) {
      console.error("Prompt couldn't be rendered in the current environment.");
    } else {
      console.error("An error occurred:", error);
    }
  });
