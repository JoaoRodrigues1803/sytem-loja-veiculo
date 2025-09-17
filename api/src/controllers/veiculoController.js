import * as Veiculo from '../models/VeiculoModel.js';
import db from '../database/data.js'; // supondo que você exporta a conexão mysql2 como db

export const cadastrar = async (req, res) => {
    try {
        const veiculo = req.body;

        // Verificar se o corpo da requisição contém os dados necessários
        if (!veiculo || Object.keys(veiculo).length === 0) {
            return res.status(400).json({
                success: false,
                status: 400,
                message: 'Dados do veículo não fornecidos'
            });
        }
        // Validar os dados do veículo
        if (!veiculo.modelo || !veiculo.ano_fabricacao || !veiculo.ano_modelo || !veiculo.cor || !veiculo.num_portas || !veiculo.categoria_id || !veiculo.montadora_id || !veiculo.tipo_cambio || !veiculo.tipo_direcao) {
            return res.status(400).json({
                success: false,
                status: 400,
                message: 'Dados do veículo incompletos ou inválidos'
            });
        }
        
        const novoVeiculo = await Veiculo.cadastrar(veiculo);   
        res.status(201).json({
            success: true,
            status: 201,
            message: 'Veículo cadastrado com sucesso',
            veiculoId: novoVeiculo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            status: 500,
            message: 'Erro ao cadastrar veículo',
            error: error.message
        });
    }
};

export const consultarPorId = async (req, res) => {
    try {
        // Obtém o ID dos parâmetros da requisição.
        let id = req.params.id;

        const veiculo = await Veiculo.consultarID(id);
        // Verificar se foram encontrados veículos
        if (veiculo.length === 0) {
            return res.status(404).json({
                success: false,
                status: 404,
                message: 'Nenhum veículo encontrado',
                data: []
            });
        }
        res.status(200).json({
            success: true,
            status: 200,
            message: 'Veículos consultados com sucesso',
            data: veiculo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            status: 500,
            message: 'Erro ao consultar veículos',
            error: error.message
        });
    }
}



export const consultarTodos = async (req, res) => {
    const search = req.query.search || '';

    try {
        let query = 'SELECT * FROM 	veiculo';
        let params = [];

        if (search) {
            query += ' WHERE modelo LIKE ?';
            const likeSearch = `%${search}%`;
            params = [likeSearch];
        }

        const [veiculo] = await db.execute(query, params);

        if (veiculo.length === 0) {
            return res.status(404).json({
                success: false,
                status: 404,
                message: 'Nenhum veículo encontrado',
                data: []
            });
        }

        return res.status(200).json({
            success: true,
            status: 200,
            message: 'Veículos consultados com sucesso',
            data: veiculo
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            status: 500,
            message: 'Erro ao consultar veículos',
            error: error.message
        });
    }
};

export const deletar = async (req, res) => {
    try {
        const id = req.params.id;

        const resultado = await Veiculo.deletar(id);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Veículo não encontrado para deletar',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Veículo deletado com sucesso',
        });
    } catch (error) {
        return View.erro(res, error);
    }
}
