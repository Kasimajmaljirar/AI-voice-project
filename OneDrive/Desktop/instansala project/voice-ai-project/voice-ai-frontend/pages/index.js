import { useState, useEffect } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Text to Speech");
  const [language, setLanguage] = useState("en");
  const [audioUrl, setAudioUrl] = useState("");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/audio?lang=${language}`)
      .then(res => res.json())
      .then(data => setAudioUrl(data.url))
      .catch(err => console.error(err));
  }, [language]);

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center">
      <div className="w-full flex justify-between items-center px-8 py-4 border-b">
        <h1 className="text-xl font-bold">ElevenLabs Clone</h1>
        <div>
          <button className="px-4 py-2 border rounded mr-2">Log in</button>
          <button className="px-4 py-2 bg-black text-white rounded">Sign up</button>
        </div>
      </div>

      <div className="flex gap-4 mt-6 flex-wrap">
        {["Text to Speech", "Agents", "Music", "Speech to Text", "Dubbing", "Voice Cloning", "ElevenReader"].map(tab => (
          <button
            key={tab}
            className={`px-4 py-2 rounded ${activeTab === tab ? "bg-black text-white" : "border"}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-6 w-[600px] border rounded-lg p-4">
        {activeTab === "Text to Speech" ? (
          <>
            <textarea
              className="w-full h-40 border rounded p-2"
              defaultValue="In the ancient land of Eldoria..."
            />

            <div className="flex justify-between items-center mt-4">
              <select
                className="border px-3 py-2 rounded"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="en">English</option>
                <option value="ar">Arabic</option>
              </select>

              <div className="flex gap-3">
                <button
                  className="px-4 py-2 bg-black text-white rounded"
                  onClick={() => {
                    if (audioUrl) {
                      const audio = new Audio(audioUrl);
                      audio.play();
                    }
                  }}
                >
                  ▶ Play
                </button>
                <a
                  href={audioUrl}
                  download
                  className="px-4 py-2 border rounded"
                >
                  ⬇ Download
                </a>
              </div>
            </div>
          </>
        ) : (
          <p className="text-gray-500">Content for {activeTab} coming soon...</p>
        )}
      </div>
    </div>
  );
}