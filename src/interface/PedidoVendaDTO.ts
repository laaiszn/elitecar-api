export interface PedidoVendaDTO {
    idPedidoVenda?: number,
    idCliente: number,
    idCarro: number,
    dataPedido: string,
    valorPedido: number,
    situacao?: boolean
}