import { Router } from "express"; // Importa o módulo Router do express
import type { Request, Response } from "express"; // Importa os módulos de requisição e resposta
import ClienteController from "./controller/ClienteController.js";
import Cliente from "./model/Cliente.js";
import PedidoVenda from "./model/PedidoVenda.js";
import PedidoVendaController from "./controller/PedidoVendaController.js";
import Carro from "./model/Carro.js";
import CarroController from "./controller/CarroController.js";

const router = Router();

router.get("/api", (req: Request, res: Response) => {
  res.status(200).json({ mensagem: "Olá, seja bem-vindo!" });
});

router.get("/api/clientes", ClienteController.todos);

router.post("/api/clientes", ClienteController.criar);
router.get("/api/clientes/:idCliente", ClienteController.cliente);
router.put("/api/clientes/remover/:idCliente", ClienteController.remover);

router.get("/api/carros", CarroController.listarCarros);

router.post("/api/pedidovenda", PedidoVendaController.criarPedido);
router.put("/api/pedidovenda/remover/:idPedido", PedidoVendaController.remover);
router.get("/api/pedidovenda", PedidoVendaController.todos);

export { router };
