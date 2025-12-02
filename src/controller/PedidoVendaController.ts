import type { PedidoVendaDTO } from "../interface/PedidoVendaDTO.js";
import PedidoVenda from "../model/PedidoVenda.js";
import type { Request, Response } from "express";

class PedidoVendaController extends PedidoVenda {
  static async criarPedido(req: Request, res: Response): Promise<Response> {
    try {
      const dadosRecebidosVenda: PedidoVendaDTO = req.body;

      const respostaModelo: boolean = await PedidoVenda.cadastrarPedido(
        dadosRecebidosVenda
      );
      if (respostaModelo) {
        return res
          .status(200)
          .json({ mensagem: "Pedido cadastrado com sucesso." });
      } else {
        return res
          .status(400)
          .json({ mensagem: "Não foi possivel cadastrar o Pedido." });
      }
    } catch (error) {
      console.error(`Erro ao consultar modelo. ${error}`);
      return res
        .status(500)
        .json({ mensagem: "Não foi possivel inserir o pedido." });
    }
  }

  static async remover(req: Request, res: Response): Promise<Response> {
    try {
      const idPedido: number = parseInt(req.params.idPedido as string);

      if (isNaN(idPedido) || idPedido <= 0) {
        return res.status(400).json({ mensagem: "ID inválido." });
      }

      const respostaModelo: boolean = await PedidoVenda.removerPedidoVenda(
        idPedido
      );
      if (respostaModelo) {
        return res
          .status(200)
          .json({ mensagem: "Pedido removido com sucesso" });
      } else {
        return res
          .status(400)
          .json({ mensagem: "Não foi possível remover o Pedido." });
      }
    } catch (error) {
      console.error(`Erro ao acessar modelo. ${error}`);
      return res
        .status(500)
        .json({ mensagem: "Não foi possível remover o Pedido" });
    }
  }
  static async todos(req: Request, res: Response): Promise<Response> {
    try {
      const listaPedidos: Array<PedidoVendaDTO> = [];

      return res.status(200).json(listaPedidos);
    } catch (error) {
      console.error(`Erro ao consultar modelo. ${error}`);

      return res.status(500).json({
        mensagem: "Não foi possível acessar a lista de pedidos.",
      });
    }
  }
}
export default PedidoVendaController;
