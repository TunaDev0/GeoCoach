# 🌍 GeoCoach - AI Geography Trainer

**GeoCoach** is an educational Chrome Extension designed to help users learn geography and improve their location recognition skills through AI-assisted analysis.

**It acts as a virtual tutor**, analyzing Google Street View™ scenes to explain visual cues (flora, architecture, road markings) that help identify regions.

---

## ⚠️ LEGAL DISCLAIMER & TERMS OF USE

**PLEASE READ CAREFULLY BEFORE USING OR INSTALLING THIS SOFTWARE.**

1.  **Educational Purpose Only**: This software is strictly an **educational tool**. It is designed to teach players how to recognize countries and regions by their visual characteristics. It is **NOT** a cheat engine, automated solver, or bot.
2.  **Non-Affiliation**: This project is **NOT** affiliated with, endorsed by, sponsored by, or connected to **GeoGuessr™** (GeoGuessr AB) or **Google™** (Google LLC) in any way. "GeoGuessr" and "Google Street View" are trademarks of their respective owners.
3.  **Terms of Service Compliance**: The developers of GeoCoach strongly condemn the use of this tool in competitive environments, ranked games, or leaderboards. Using external assistance in competitive modes violates the Terms of Service of most geography gaming platforms. **You generally agree to use this tool ONLY in Single Player modes, "Streaks", or unranked challenges for personal learning.**
4.  **No Liability**: The authors of this software are not responsible for any bans, account suspensions, or other penalties incurred by users who violate the Terms of Service of third-party platforms. Use this software at your own risk and responsibility.

---

## ✨ Educational Features

- **🤖 AI Analysis**: Uses advanced Vision AI (OpenAI, Anthropic, Gemini) to describe the scene.
- **🎓 Didactic Reasoning**: Explains *why* a location is likely (e.g., *"The yellow center line and tropical vegetation suggest..."*).
- **🙈 Spoiler-Free Learning**: By default, the tool hides specific country names and coordinates, encouraging you to deduce the location yourself based on the clues provided.
- **🔑 Key Hints**: Highlights educational "meta" clues (e.g., unique utility poles, license plate formats) known to geography enthusiasts.
- **🗣️ Multi-Language Support**: Learn in your native language (English, Spanish, French, Italian, German, etc.).

## 🚀 Installation

This extension is provided as open-source software for inspection and local development.

1.  **Download** the source code.
2.  Open Chrome/Edge and go to `chrome://extensions/`.
3.  Enable **Developer mode**.
4.  Click **Load unpacked** and select the project folder.

## ⚙️ Configuration

GeoCoach requires you to bring your own API Key. Your key is stored **locally** on your device.

1.  Open the extension Side Panel.
2.  Go to **Settings**.
3.  Enter your API Key (e.g., OpenAI, Anthropic, Gemini).
4.  Select your preferred learning language.

## 🔒 Privacy

- **Local Processing**: Your API keys are stored in your browser's local storage (`chrome.storage.local`).
- **No Data Collection**: This extension does not collect, store, or transmit any personal user data to the developers.
- **Direct API Calls**: Images are sent directly from your browser to your chosen AI provider (e.g., OpenAI) solely for analysis.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
