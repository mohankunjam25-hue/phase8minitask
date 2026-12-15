const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateReadme = async (projectDetails) => {
  const prompt = `
You are a professional technical documentation writer.

Generate a complete and professional README.md file.

Project Name: ${projectDetails.projectName}
Description: ${projectDetails.description}
Technologies: ${projectDetails.technologies.join(", ")}
Features: ${projectDetails.features.join(", ")}
Installation: ${projectDetails.installation}

Include these sections:
1. Project Title
2. Description
3. Features
4. Technologies Used
5. Installation
6. Usage
7. Contributing
8. License

Return only Markdown content.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
};

module.exports = generateReadme;
