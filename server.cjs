var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
var DB_FILE = import_path.default.join(process.cwd(), "database.json");
app.use(import_express.default.json());
var aiClient = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey !== "") {
      try {
        aiClient = new import_genai.GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build"
            }
          }
        });
        console.log("Gemini API Client initialized successfully.");
      } catch (e) {
        console.error("Failed to initialize Gemini Client:", e);
      }
    } else {
      console.warn("GEMINI_API_KEY is not configured or is using placeholder. AI drafts will be simulated.");
    }
  }
  return aiClient;
}
var DEFAULT_DB = {
  reservations: [
    {
      id: "R-7281",
      name: "Dr. Ant\xF3nio Agostinho Manuel",
      email: "antonio.manuel@enterprise-ao.com",
      phone: "+244 923 456 789",
      whatsapp: "+244 923 456 789",
      company: "Sonangol E.P.",
      roomType: "suite_executiva",
      checkIn: "2026-07-10",
      checkOut: "2026-07-15",
      arrivalTime: "14:30",
      guests: 2,
      observations: "Solicita-se transfer do aeroporto de Luanda se poss\xEDvel. Quarto em andar silencioso.",
      status: "approved",
      totalPrice: 2e5,
      createdAt: new Date(Date.now() - 36e5 * 24).toISOString(),
      emailSent: true,
      emailDraft: "<h3>Confirma\xE7\xE3o de Reserva de Luxo - Rekomessus</h3><p>Prezado Dr. Ant\xF3nio Agostinho Manuel,</p><p>\xC9 com imenso prazer que confirmamos a sua estadia na nossa <strong>Suite Executiva</strong> de 10 a 15 de Julho de 2026. A sua suite estar\xE1 pronta a partir das 13h00.</p><p>Agradecemos a prefer\xEAncia pelo Rekomessus Residencial & Restaurante, o seu ref\xFAgio de sofistica\xE7\xE3o e bem-estar no cora\xE7\xE3o de Luanda.</p>"
    },
    {
      id: "R-1092",
      name: "Mariana Silva Santos",
      email: "mariana.santos@gmail.com",
      phone: "+244 912 345 678",
      whatsapp: "+244 912 345 678",
      roomType: "suite_casal",
      checkIn: "2026-07-18",
      checkOut: "2026-07-20",
      arrivalTime: "15:00",
      guests: 2,
      observations: "Comemora\xE7\xE3o de anivers\xE1rio de casamento. Se puderem colocar flores no quarto agrade\xE7o.",
      status: "pending",
      totalPrice: 5e4,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      emailSent: false
    }
  ],
  tableReservations: [
    {
      id: "T-8821",
      name: "Eng. Carlos Neto",
      phone: "+244 931 777 888",
      whatsapp: "+244 931 777 888",
      date: "2026-07-04",
      time: "20:00",
      guests: 4,
      area: "esplanada",
      observations: "Mesa perto da \xE1rea de m\xFAsica ao vivo. Jantar de neg\xF3cios.",
      status: "confirmed",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }
  ],
  reviews: [
    {
      id: "REV-1",
      name: "Afonso Rodrigues",
      rating: 5,
      comment: "Instala\xE7\xF5es de alt\xEDssimo padr\xE3o em Luanda! As suites s\xE3o extremamente limpas, confort\xE1veis e modernas. O atendimento da recep\xE7\xE3o \xE9 digno de um hotel 5 estrelas. Recomendo fortemente a Suite Executiva.",
      date: "2026-06-25",
      status: "approved"
    },
    {
      id: "REV-2",
      name: "Dr\xAA Isabel Cavalcanti",
      rating: 5,
      comment: "O restaurante do Rekomessus \xE9 simplesmente divinal. A comida t\xEDpica angolana funde-se com o requinte internacional de forma perfeita. O ambiente \xE9 seguro, limpo e super luxuoso.",
      date: "2026-06-28",
      status: "approved"
    },
    {
      id: "REV-3",
      name: "Mauro Barbosa",
      rating: 4,
      comment: "Excelente op\xE7\xE3o de estadia curta (por horas) ou di\xE1ria em Luanda. Muito higi\xE9nico, discreto e com atendimento r\xE1pido e atencioso 24 horas por dia.",
      date: "2026-07-01",
      status: "approved"
    }
  ]
};
function readDB() {
  try {
    if (!import_fs.default.existsSync(DB_FILE)) {
      import_fs.default.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), "utf8");
      return DEFAULT_DB;
    }
    const raw = import_fs.default.readFileSync(DB_FILE, "utf8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error reading database file, returning default:", error);
    return DEFAULT_DB;
  }
}
function writeDB(data) {
  try {
    import_fs.default.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Error writing database file:", error);
  }
}
function calculateReservationPrice(roomType, checkInStr, checkOutStr) {
  const checkIn = new Date(checkInStr);
  const checkOut = new Date(checkOutStr);
  const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
  const diffDays = Math.ceil(diffTime / (1e3 * 60 * 60 * 24)) || 1;
  if (roomType === "2_horas") return 1e4;
  if (roomType === "3_horas") return 13e3;
  if (roomType === "suite_casal") return 25e3 * diffDays;
  if (roomType === "suite_executiva") return 4e4 * diffDays;
  return 25e3;
}
async function generateAIEmailDraft(reservation) {
  const client = getGeminiClient();
  const roomName = reservation.roomType === "2_horas" ? "Quarto 2 Horas" : reservation.roomType === "3_horas" ? "Quarto 3 Horas" : reservation.roomType === "suite_casal" ? "Suite Casal" : "Suite Executiva";
  const formattedPrice = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "Kz", minimumFractionDigits: 0 }).format(reservation.totalPrice).replace("Kz", "Kz");
  const prompt = `Escreva um e-mail de confirma\xE7\xE3o de reserva formal, altamente luxuoso, po\xE9tico e acolhedor para o seguinte cliente:
  Cliente: ${reservation.name}
  E-mail: ${reservation.email}
  Telefone: ${reservation.phone}
  Tipo de Quarto/Estadia: ${roomName}
  Entrada (Check-In): ${reservation.checkIn} (a partir das 13h00)
  Sa\xEDda (Check-Out): ${reservation.checkOut} (at\xE9 \xE0s 12h00)
  Hor\xE1rio Previsto de Chegada: ${reservation.arrivalTime}
  N\xFAmero de H\xF3spedes: ${reservation.guests}
  Valor Total Estimado: ${formattedPrice}
  Observa\xE7\xF5es do H\xF3spede: "${reservation.observations || "Nenhuma"}"

  Por favor, inclua no e-mail:
  1. Uma sauda\xE7\xE3o extremamente cordial e elegante.
  2. Confirma\xE7\xE3o calorosa dos detalhes da reserva.
  3. Informa\xE7\xF5es de pagamento do hotel boutique Rekomessus:
     - IBAN: 0040 0000 7364 2824 1017 9 (Banco BAI)
     - Conta: 2736 42824 10 001
     - Benefici\xE1rio: BC Rekomessus SU LDA
     - Enfatizar com refinamento que para garantir a reserva, o comprovativo deve ser enviado para o nosso WhatsApp (+244 924 387 878) ou respondendo a este e-mail.
  4. Lembretes sobre regras do hotel (Check-in 13:00, Check-out 12:00, cancelamentos permitidos com m\xEDnimo de 24h de anteced\xEAncia).
  5. Uma assinatura luxuosa em nome da "Equipa de Concierge & Reservas do Rekomessus Residencial".

  Retorne apenas o conte\xFAdo em formato HTML limpo (usando tags como h3, p, ul, li, strong, etc. bem formatadas, sem blocos markdown extra, apenas o HTML direto). Use um tom de hotel 5 estrelas internacional estilo Ritz ou Four Seasons, adaptado \xE0 exclusividade de Luanda.`;
  if (client) {
    try {
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "Voc\xEA \xE9 o Diretor de Reservas e Hospitalidade do Rekomessus Residencial & Restaurante, um hotel boutique de luxo renomado na Nova Vida, Luanda. Voc\xEA fala com extremo profissionalismo, requinte e gentileza impec\xE1vel em portugu\xEAs.",
          temperature: 0.7
        }
      });
      return response.text || "";
    } catch (error) {
      console.error("Gemini failed to generate draft:", error);
    }
  }
  return `
    <div style="font-family: 'Inter', sans-serif; max-width: 600px; color: #111; line-height: 1.6;">
      <h3 style="color: #0b5d34; font-size: 20px; border-bottom: 1px solid #eaeaea; padding-bottom: 10px;">Confirma\xE7\xE3o de Reserva - Rekomessus Residencial</h3>
      <p>Prezado(a) <strong>${reservation.name}</strong>,</p>
      <p>Temos a honra de confirmar a sua reserva no <strong>Rekomessus Residencial & Restaurante</strong>, o seu ref\xFAgio de exclusividade e luxo na Nova Vida, Luanda.</p>
      <div style="background-color: #f9f9f9; border-left: 4px solid #15C827; padding: 15px; margin: 20px 0;">
        <h4 style="margin-top:0; color: #333;">Detalhes da sua Estadia:</h4>
        <ul style="list-style: none; padding-left: 0; margin-bottom: 0;">
          <li><strong>Acomoda\xE7\xE3o:</strong> ${roomName}</li>
          <li><strong>Entrada:</strong> ${reservation.checkIn} (a partir das 13h00)</li>
          <li><strong>Sa\xEDda:</strong> ${reservation.checkOut} (at\xE9 \xE0s 12h00)</li>
          <li><strong>H\xF3spedes:</strong> ${reservation.guests} pessoa(s)</li>
          <li><strong>Valor Total:</strong> ${formattedPrice}</li>
        </ul>
      </div>
      <p><strong>Coordenadas Banc\xE1rias para Confirma\xE7\xE3o (Banco BAI):</strong><br>
      \u2022 <strong>IBAN:</strong> 0040 0000 7364 2824 1017 9<br>
      \u2022 <strong>Conta:</strong> 2736 42824 10 001<br>
      \u2022 <strong>Benefici\xE1rio:</strong> BC Rekomessus SU LDA</p>
      <p style="font-size: 14px; color: #666;"><em>Nota: Solicitamos o envio do comprovativo de pagamento para o nosso WhatsApp (+244 924 387 878) ou respondendo a este e-mail para validar a sua reserva at\xE9 24h antes da chegada.</em></p>
      <p>Estamos ansiosos por receb\xEA-lo(a) e assegurar que a sua estadia seja verdadeiramente inesquec\xEDvel.</p>
      <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 20px 0;">
      <p style="font-size: 14px; color: #777;">Atenciosamente,<br><strong>A Equipa de Concierge & Reservas</strong><br>Rekomessus Residencial & Restaurante, Luanda</p>
    </div>
  `;
}
app.get("/api/reviews", (req, res) => {
  const db = readDB();
  const approvedOnly = req.query.all !== "true";
  const reviews = approvedOnly ? db.reviews.filter((r) => r.status === "approved") : db.reviews;
  res.json(reviews);
});
app.post("/api/reviews", (req, res) => {
  const { name, rating, comment } = req.body;
  if (!name || !rating || !comment) {
    return res.status(400).json({ error: "Por favor preencha todos os campos obrigat\xF3rios." });
  }
  const db = readDB();
  const newReview = {
    id: `REV-${Date.now()}`,
    name,
    rating: Number(rating),
    comment,
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    status: "approved"
    // approved automatically for seamless demo flow
  };
  db.reviews.unshift(newReview);
  writeDB(db);
  res.status(201).json(newReview);
});
app.get("/api/reservations", (req, res) => {
  const db = readDB();
  res.json(db.reservations);
});
app.post("/api/reservations", async (req, res) => {
  const { name, email, phone, whatsapp, company, roomType, checkIn, checkOut, arrivalTime, guests, observations } = req.body;
  if (!name || !email || !phone || !whatsapp || !roomType || !checkIn || !checkOut || !arrivalTime || !guests) {
    return res.status(400).json({ error: "Por favor, preencha todos os campos obrigat\xF3rios para efetuar a reserva." });
  }
  const db = readDB();
  const totalPrice = calculateReservationPrice(roomType, checkIn, checkOut);
  const newReservation = {
    id: `R-${Math.floor(1e3 + Math.random() * 9e3)}`,
    name,
    email,
    phone,
    whatsapp,
    company: company || "",
    roomType,
    checkIn,
    checkOut,
    arrivalTime,
    guests: Number(guests),
    observations: observations || "",
    status: "pending",
    totalPrice,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    emailSent: true,
    // Will simulate true because we generate the draft immediately
    emailDraft: ""
  };
  try {
    newReservation.emailDraft = await generateAIEmailDraft(newReservation);
  } catch (error) {
    console.error("Error generating AI email draft:", error);
  }
  db.reservations.unshift(newReservation);
  writeDB(db);
  res.status(201).json({
    success: true,
    message: "Reserva registada com sucesso! Um e-mail de confirma\xE7\xE3o com as coordenadas de pagamento foi redigido automaticamente pela nossa Intelig\xEAncia Artificial.",
    reservation: newReservation
  });
});
app.post("/api/reservations/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ error: "Status n\xE3o fornecido." });
  }
  const db = readDB();
  const index = db.reservations.findIndex((r) => r.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Reserva n\xE3o encontrada." });
  }
  db.reservations[index].status = status;
  writeDB(db);
  res.json({ success: true, reservation: db.reservations[index] });
});
app.get("/api/table-reservations", (req, res) => {
  const db = readDB();
  res.json(db.tableReservations);
});
app.post("/api/table-reservations", (req, res) => {
  const { name, phone, whatsapp, date, time, guests, area, observations } = req.body;
  if (!name || !phone || !whatsapp || !date || !time || !guests || !area) {
    return res.status(400).json({ error: "Por favor, preencha todos os campos obrigat\xF3rios para reservar a sua mesa." });
  }
  const db = readDB();
  const newTableRes = {
    id: `T-${Math.floor(1e3 + Math.random() * 9e3)}`,
    name,
    phone,
    whatsapp,
    date,
    time,
    guests: Number(guests),
    area,
    observations: observations || "",
    status: "confirmed",
    // Automatically confirmed for instant guest gratification
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  db.tableReservations.unshift(newTableRes);
  writeDB(db);
  res.status(201).json({
    success: true,
    message: "Mesa reservada com sucesso! Estamos ansiosos por receb\xEA-lo no nosso restaurante premium.",
    reservation: newTableRes
  });
});
app.post("/api/table-reservations/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ error: "Status n\xE3o fornecido." });
  }
  const db = readDB();
  const index = db.tableReservations.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Reserva de mesa n\xE3o encontrada." });
  }
  db.tableReservations[index].status = status;
  writeDB(db);
  res.json({ success: true, reservation: db.tableReservations[index] });
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
    console.log("Serving static production files from /dist.");
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Rekomessus Hotel Boutique server running at http://0.0.0.0:${PORT}`);
  });
}
startServer().catch((error) => {
  console.error("Critical error starting hotel server:", error);
});
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
//# sourceMappingURL=server.cjs.map
