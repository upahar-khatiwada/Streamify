import fs from "fs";
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

const corsOptions = {
  origin: "http://localhost:5173",
};

app.use(cors(corsOptions));
app.use(express.static("../assets"));

function getAllAssets(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const assets: string[] = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      assets.push(...getAllAssets(`${dir}/${entry.name}`));
    } else {
      assets.push(`${dir}/${entry.name}`);
    }
  }
  return assets;
}

function getAllMusicAssets(dir: string): string[] {
  const assets = getAllAssets(dir);
  return assets.filter(
    (asset) =>
      asset.endsWith(".mp3") ||
      asset.endsWith(".wav") ||
      asset.endsWith(".flac"),
  );
}

app.get("/api/music", (req, res) => {
  const musicAssets = getAllMusicAssets("../assets");
  return res.status(200).json(musicAssets);
});

app.get("/api/music/:id", (req, res) => {
  const musicAssets = getAllMusicAssets("../assets");
  const musicId = req.params.id as unknown as number;
  const musicAsset = musicAssets[musicId - 1] as string;

  const range = req.headers.range;

  if (!range) {
    return res.status(400).send("Range header is required");
  }

  const chunkSize = 1024 * 1024;
  const fileSize = fs.statSync(musicAsset).size;
  const start = Number(range.replace(/\D/g, ""));
  const end = Math.min(start + chunkSize, fileSize - 1);

  const contentLength = end - start + 1;
  const headers = {
    "Content-Range": `bytes ${start}-${end}/${fileSize}`,
    "Accept-Ranges": "bytes",
    "Content-Length": contentLength,
    "Content-Type": "audio/mpeg",
  };

  res.writeHead(206, headers);
  const stream = fs.createReadStream(musicAsset, { start, end });
  stream.pipe(res);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
