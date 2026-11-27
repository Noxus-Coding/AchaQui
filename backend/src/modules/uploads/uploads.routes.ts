import { Router } from "express";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { gerarAssinaturaUploadController } from "./uploads.controller.js";

export const uploadsRoutes = Router();

uploadsRoutes.post(
  "/assinatura",
  authMiddleware,
  gerarAssinaturaUploadController
);
