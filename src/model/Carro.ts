import type { CarroDTO } from "../interface/CarroDTO.js";
import { DatabaseModel } from "./DatabaseModel.js";     


const database = new DatabaseModel().pool;
  //
class Carro {
    private idCarro: number = 0;        
    private marca: string;              
    private modelo: string;           
    private ano: number;              
    private cor: string;                
    private situacao: boolean = true;
    /**
     * 
     * @param marca 
     * @param modelo 
     * @param ano 
     * @param cor 
     * @param situacao 
     * @param idCarro 
     */


    constructor(
        _marca: string,
        _modelo: string,
        _ano: number,
        _cor: string,
        _situacao: boolean
    ) {
        this.marca = _marca;
        this.modelo = _modelo;
        this.ano = _ano;
        this.cor = _cor;
        this.situacao = _situacao;
    }
    /**  
     * @returns
     * 
     */
    public getIdCarro(): number {
        return this.idCarro;
    }

    /** 
     * @param idCarro 
     */
    public setIdCarro(idCarro: number): void {
        this.idCarro = idCarro;
    }
     /**
        * @returns
        */
    public getMarca(): string {
        return this.marca;
    }
    /** 
     * @param marca 
     */
    public setMarca(marca: string): void {
        this.marca = marca;
    }
    /**
     * * @returns 
     */
    public getModelo(): string {
        return this.modelo;
    }
    /**
     * * @param modelo 
     */
    public setModelo(modelo: string): void {
        this.modelo = modelo;
    }
    /**
     * @returns 
     */
    public getAno(): number {
        return this.ano;
    }
    /** 
     * @param ano 
     */
    public setAno(ano: number): void {
        this.ano = ano;
    }
    /**
     * @returns 
     */
    public getCor(): string {
        return this.cor;
    }
    /** 
     * @param cor 
     */ 
    public setCor(cor: string): void {
        this.cor = cor;
    }
    /**
     * @returns 
     */
    public getSituacao(): boolean {
        return this.situacao;
    }

    /** 
     * @param situacao 
     */
    public setSituacao(situacao: boolean): void {
        this.situacao = situacao; 
    }

    static async listarCarros(): Promise<Array<Carro> | null>{
        try {
            
            let listaCarros: Array<Carro> = [];
            const querySelectCarros = 'SELECT * FROM Carros;';
            const respostaBD = await database.query(querySelectCarros);

                respostaBD.rows.forEach((carroBD) => {
                    const novoCarro: Carro = new Carro(
                        carroBD.marca,
                        carroBD.modelo,
                        carroBD.ano,
                        carroBD.cor,
                        carroBD.situacao
                    );
                    novoCarro.setIdCarro(carroBD.id_carro);
                    listaCarros.push(novoCarro);
                });

                return listaCarros;
        } catch (error) {
                console.error(`Erro na consulta ao banco de dados. ${error}`);
                return null;
        }
    }
     static async cadastrarCarro(carro: CarroDTO): Promise<boolean> {
        try {
            const queryInsertCarro = `INSERT INTO carros (marca, modelo, ano, cor)
                                VALUES
                                ($1, $2, $3, $4)
                                RETURNING id_carro;`;


            const respostaBD = await database.query(queryInsertCarro, [
                carro.marca.toUpperCase(), 
                carro.modelo.toUpperCase(),     
                carro.cor.toUpperCase()    
            ]);
    
            if (respostaBD.rows.length > 0) {

                console.info(`Carro cadastrado com sucesso. ID: ${respostaBD.rows[0].id_carro}`);
                return true;
            }
            return false;
        } catch (error) {
            console.error(`Erro na consulta ao banco de dados. ${error}`);
            return false;
        }
    }

    static async removerCarro(idCarro: number): Promise<boolean> {
        try {
            const queryDeleteCarro = `UPDATE carro SET situacao = FALSE WHERE id_carro=$1;`;

            const respostaBD = await database.query(queryDeleteCarro,[idCarro]);
            if(respostaBD.rowCount != 0) {
                console.info(`Carro removido com sucesso`);
                return true;
            }
            return false;
        } catch (error) {
            console.error(`Erro ao remover carro no banco de dados. ${error}`);
            return false;
        }
        
    }
}

export default Carro;

