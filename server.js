const fs = require("fs");
  const path = require("path");
  const cors = require("cors");
  const app = express();
  app.use(cors());
  app.use(express.json());
  const DATA_FILE = path.join(__dirname, "data.json");
  function readData() {
    try { return JSON.parse(fs.readFileSync(DATA_FILE, "utf8")); } catch (e) { return { memory: [],
  chats: [] }; }
  }
  function writeData(data) { fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2)); }
  app.post("/backup", (req, res) => {
    const { memory, chats } = req.body || {};
    writeData({ memory: memory || [], chats: chats || [] });
    res.json({ ok: true });
  });
  app.get("/backup", (req, res) => {
    res.json(readData());
  });
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log("Backup server on " + PORT));