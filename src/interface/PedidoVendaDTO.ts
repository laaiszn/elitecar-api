export interface PedidoVendaDTO {
  idPedidoVenda?: number;
  idCliente: number;
  idCarro: number;
  dataPedido: string;
  valorPedido: number;
  nomeCliente: string;
  marcaCarro: string;
  modeloCarro: string;
  situacao?: boolean;
}
