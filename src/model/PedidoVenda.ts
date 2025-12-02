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
  static async listarPedidosVenda(): Promise<Array<PedidoVendaDTO> | null> {
    try {
      const listaDePedidos: Array<PedidoVendaDTO> = [];

      const querySelectPedidos = `
            SELECT
                pv.id_pedido,
                pv.id_cliente,
                c.nome AS nome_cliente,
                pv.id_carro,
                ca.marca AS marca_carro,
                ca.modelo AS modelo_carro,
                pv.data_pedido,
                pv.valor_pedido,
                pv.situacao
            FROM pedidos_venda pv
            JOIN clientes c ON pv.id_cliente = c.id_cliente
            JOIN carros ca ON pv.id_carro = ca.id_carro
            WHERE pv.situacao = TRUE;
        `;

      const respostaBD = await database.query(querySelectPedidos);

      respostaBD.rows.forEach((pedidoBD) => {
        const dto: PedidoVendaDTO = {
          idPedidoVenda: pedidoBD.id_pedido,
          idCliente: pedidoBD.id_cliente,
          nomeCliente: pedidoBD.nome_cliente,
          idCarro: pedidoBD.id_carro,
          marcaCarro: pedidoBD.marca_carro,
          modeloCarro: pedidoBD.modelo_carro,
          dataPedido: pedidoBD.data_pedido,
          valorPedido: pedidoBD.valor_pedido,
          situacao: pedidoBD.situacao,
        };

        listaDePedidos.push(dto);
      });

      return listaDePedidos;
    } catch (error) {
      console.error(`Erro na consulta com o banco de dados.`, error);
      return null;
    }
  }

  static async listarPedidoVenda(
    idPedido: number
  ): Promise<PedidoVendaDTO | null> {
    try {
      const pedidoVenda: PedidoVendaDTO | null = null;

      const querySelectPedidos = `
            SELECT
                pv.id_pedido,
                pv.id_cliente,
                c.nome AS nome_cliente,
                pv.id_carro,
                ca.marca AS marca_carro,
                ca.modelo AS modelo_carro,
                pv.data_pedido,
                pv.valor_pedido,
                pv.situacao
            FROM pedidos_venda pv
            JOIN clientes c ON pv.id_cliente = c.id_cliente
            JOIN carros ca ON pv.id_carro = ca.id_carro
            WHERE pv.id_pedido = $1;
        `;

      const respostaBD = await database.query(querySelectPedidos, [idPedido]);

      respostaBD.rows.forEach((pedidoBD) => {
        const dto: PedidoVendaDTO = {
          idPedidoVenda: pedidoBD.id_pedido,
          idCliente: pedidoBD.id_cliente,
          nomeCliente: pedidoBD.nome_cliente,
          idCarro: pedidoBD.id_carro,
          marcaCarro: pedidoBD.marca_carro,
          modeloCarro: pedidoBD.modelo_carro,
          dataPedido: pedidoBD.data_pedido,
          valorPedido: pedidoBD.valor_pedido,
          situacao: pedidoBD.situacao,
        };

        return dto;
      });

      return pedidoVenda;
    } catch (error) {
      console.error(`Erro na consulta com o banco de dados. ${error}`);
      return null;
    }
  }
}

export default PedidoVenda;
