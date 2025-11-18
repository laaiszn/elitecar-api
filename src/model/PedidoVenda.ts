import type { PedidoVendaDTO } from "../interface/PedidoVendaDTO.js";
import { DatabaseModel } from "./DatabaseModel.js";

const database = new DatabaseModel().pool;

class PedidoVenda {
  private idPedido: number = 0;
  private idCliente: number;
  private idCarro: number;
  private dataPedido: Date;
  private valorPedido: number;
  private situacao: boolean = true;

  constructor(
    _idCliente: number,
    _idCarro: number,
    _dataPedido: Date,
    _valorPedido: number
  ) {
    this.idCliente = _idCliente;
    this.idCarro = _idCarro;
    this.dataPedido = _dataPedido;
    this.valorPedido = _valorPedido;
  }

  public getIdPedido(): number {
    return this.idPedido;
  }

  public setIdPedido(idPedido: number): void {
    this.idPedido = idPedido;
  }

  public getIdCliente(): number {
    return this.idCliente;
  }

  public setIdCliente(idCliente: number): void {
    this.idCliente = idCliente;
  }

  public getIdCarro(): number {
    return this.idCarro;
  }

  public setIdCarro(idCarro: number): void {
    this.idCarro = idCarro;
  }

  public getDataPedido(): Date {
    return this.dataPedido;
  }

  public setDataPedido(dataPedido: Date): void {
    this.dataPedido = dataPedido;
  }

  public getValorPedido(): number {
    return this.valorPedido;
  }

  public setValorPedido(valorPedido: number): void {
    this.valorPedido = valorPedido;
  }

  public getSituacao(): boolean {
    return this.situacao;
  }

  public setSituacao(_situacao: boolean): void {
    this.situacao = _situacao;
  }

  static async cadastrarPedido(pedido: PedidoVendaDTO): Promise<boolean> {
    try {
      const queryInsertPedido = `INSERT INTO pedidos_venda (id_cliente, id_carro, data_pedido, valor_pedido)
                                VALUES
                                ($1, $2, $3, $4)
                                RETURNING id_pedido;`;

      const respostaBD = await database.query(queryInsertPedido, [
        pedido.idCarro,
        pedido.idCliente,
        new Date(pedido.dataPedido),
        pedido.valorPedido,
      ]);

      if (respostaBD.rows.length > 0) {
        console.info(
          `Pedido de venda cadastrado com sucesso. ID: ${respostaBD.rows[0].id_pedido}`
        );

        return true;
      }

      return false;
    } catch (error) {
      console.error(`Erro na consulta ao banco de dados. ${error}`);

      return false;
    }
  }
  static async removerPedidoVenda(IdPedidoVenda: number): Promise<boolean> {
    try {
      const queryDeletePedidoVenda = `UPDATE pedidos_venda SET situacao = FALSE WHERE id_pedido=$1;`;

      const respostaBD = await database.query(queryDeletePedidoVenda, [
        IdPedidoVenda,
      ]);
      if (respostaBD.rowCount != 0) {
        console.info(`Carro removido com sucesso`);
        return true;
      }
      return false;
    } catch (error) {
      console.error(`Erro ao remover carro de banco de dados. ${error}`);
      return false;
    }
  }
}

export default PedidoVenda;
