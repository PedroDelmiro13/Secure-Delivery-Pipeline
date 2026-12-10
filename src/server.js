import { app } from "./app.js";

const port = process.env.PORT || 3000;
const server = app.listen(port, () => console.log(`API na porta ${port}`));

// encerramento limpo (importante em container: docker stop manda SIGTERM)
process.on("SIGTERM", () => server.close(() => process.exit(0)));