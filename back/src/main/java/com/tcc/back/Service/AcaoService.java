

package com.tcc.back.Service;

import com.tcc.back.Model.Enum.Acao;
import com.tcc.back.Repository.AcaoRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AcaoService {

    private final AcaoRepository acaoRepository;

    public AcaoService(AcaoRepository acaoRepository) {
        this.acaoRepository = acaoRepository;
    }

    public List<Acao> listarAcoes() {
        return acaoRepository.getLista();
    }

    public String registrarAcao(Acao acao) {

        if (acao == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Os dados da ocorrência não foram enviados."
            );
        }

        if (acao.getIdAluno() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "O ID do aluno é obrigatório."
            );
        }

        if (acao.getIdTurma() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "O ID da turma é obrigatório."
            );
        }

        if (acao.getDataOcorrencia() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A data da ocorrência é obrigatória."
            );
        }

        if (acao.getHoraOcorrencia() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A hora da ocorrência é obrigatória."
            );
        }

        if (acao.getTipoOcorrencia() == null ||
                acao.getTipoOcorrencia().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "O tipo da ocorrência é obrigatório."
            );
        }

        return acaoRepository.addAcao(acao);
    }

    public String atualizarAcao(Long id, Acao acaoAtualizada) {

        if (id == null || id <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "ID da ocorrência inválido."
            );
        }

        if (acaoAtualizada == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Os dados da ocorrência não foram enviados."
            );
        }

        return acaoRepository.updateAcao(id, acaoAtualizada);
    }

    public String deletarAcao(Long id) {

        if (id == null || id <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "ID da ocorrência inválido."
            );
        }

        return acaoRepository.deleteAcao(id);
    }
}
