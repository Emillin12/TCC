package com.tcc.back.Repository;

import com.tcc.back.Model.Enum.Acao;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Date;
import java.sql.Time;
import java.util.List;

// Acao = tabela "ocorrencias" + o anexo dela em "anexos"
@Repository
public class AcaoRepository {

    private final JdbcTemplate jdbc;

    public AcaoRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public List<Acao> getLista() {
        return jdbc.query(
<<<<<<< Updated upstream
                "SELECT o.id, o.id_aluno, o.id_turma, o.data_ocorrencia, o.hora_ocorrencia, o.tipo_ocorrencia, " +
                        "o.justificativa, o.observacao, a.tipo_documento, a.imagem_documento, a.descricao_documento " +
                        "FROM ocorrencias o " +
                        "LEFT JOIN anexos a ON a.id_ocorrencia = o.id " +
                        "ORDER BY o.data_ocorrencia DESC, o.hora_ocorrencia DESC",
                (linha, numero) -> new Acao(
                        linha.getLong("id"),
                        linha.getLong("id_aluno"),
                        linha.getObject("id_turma", Long.class),
                        linha.getDate("data_ocorrencia") != null ? linha.getDate("data_ocorrencia").toLocalDate() : null,
                        linha.getTime("hora_ocorrencia") != null ? linha.getTime("hora_ocorrencia").toLocalTime() : null,
                        linha.getString("tipo_ocorrencia"),
                        linha.getString("justificativa"),
                        linha.getString("observacao"),
                        linha.getString("tipo_documento"),
                        linha.getBytes("imagem_documento"),
                        linha.getString("descricao_documento")
=======
                "SELECT id, id_do_aluno, id_da_turma, data_do_atraso, hora_do_atraso, tipo_da_ocorrencia, " +
                        "justificativa_da_ocorrencia, observacoes_adicionais, tipo_do_documento, imagem_do_documento, descricao " +
                        "FROM acao ORDER BY data_do_atraso DESC, hora_do_atraso DESC",
                (linha, numero) -> new Acao(
                        linha.getLong("id"),
                        linha.getLong("id_aluno"),
                        linha.getLong("id_turma"),
                        linha.getDate("data_do_atraso") != null ? linha.getDate("data_do_atraso").toLocalDate() : null,
                        linha.getTime("hora_do_atraso") != null ? linha.getTime("hora_do_atraso").toLocalTime() : null,
                        linha.getString("tipo_da_ocorrencia"),
                        linha.getString("justificativa_da_ocorrencia"),
                        linha.getString("observacoes_adicionais"),
                        linha.getString("tipo_do_documento"),
                        linha.getBytes("imagem_do_documento"),
                        linha.getString("descricao")
>>>>>>> Stashed changes
                )
        );
    }

    @Transactional
    public String addAcao(Acao acao) {
<<<<<<< Updated upstream
        Long id = jdbc.queryForObject(
                "INSERT INTO ocorrencias (id_aluno, id_turma, data_ocorrencia, hora_ocorrencia, " +
                        "tipo_ocorrencia, justificativa, observacao) " +
                        "VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id",
                Long.class,
                acao.getIdAluno(),
                acao.getIdTurma(),
                acao.getDataOcorrencia() != null ? Date.valueOf(acao.getDataOcorrencia()) : null,
                acao.getHoraOcorrencia() != null ? Time.valueOf(acao.getHoraOcorrencia()) : null,
                acao.getTipoOcorrencia(),
                acao.getJustificativa(),
                acao.getObservacao()
=======
        jdbc.update(
                "INSERT INTO acao (id,id_do_aluno, id_da_turma,nome_do_aluno, nome_da_turma, data_do_atraso, hora_do_atraso, tipo_da_ocorrencia, " +
                        "justificativa_da_ocorrencia, observacoes_adicionais, tipo_do_documento, imagem_do_documento, descricao) " +
                        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                acao.getIdAluno(),
                acao.getIdTurma(),
                acao.getDataDoAtraso() != null ? Date.valueOf(acao.getDataDoAtraso()) : null,
                acao.getHoraDoAtraso() != null ? Time.valueOf(acao.getHoraDoAtraso()) : null,
                acao.getTipoDaOcorrencia(),
                acao.getJustificativa_da_ocorrencia(),
                acao.getObservacoes_adicionais(),
                acao.getTipoDoDocumento(),
                acao.getImagemDoDocumento(),
                acao.getDescricaoDocumento()
>>>>>>> Stashed changes
        );
        salvarAnexo(id, acao);
        return "Registro de ocorrência salvo com sucesso!";
    }

    @Transactional
    public String updateAcao(Long id, Acao acaoAtualizada) {
        int linhas = jdbc.update(
<<<<<<< Updated upstream
                "UPDATE ocorrencias SET id_aluno = ?, id_turma = ?, data_ocorrencia = ?, " +
                        "hora_ocorrencia = ?, tipo_ocorrencia = ?, justificativa = ?, observacao = ? " +
                        "WHERE id = ?",
                acaoAtualizada.getIdAluno(),
                acaoAtualizada.getIdTurma(),
                acaoAtualizada.getDataOcorrencia() != null ? Date.valueOf(acaoAtualizada.getDataOcorrencia()) : null,
                acaoAtualizada.getHoraOcorrencia() != null ? Time.valueOf(acaoAtualizada.getHoraOcorrencia()) : null,
                acaoAtualizada.getTipoOcorrencia(),
                acaoAtualizada.getJustificativa(),
                acaoAtualizada.getObservacao(),
=======
                "UPDATE acao SET id_aluno = ?, id_turma = ?, data_do_atraso = ?, hora_do_atraso = ?, " +
                        "tipo_ocorrencia = ?, justificativa = ?, observacao = ?, tipo_documento = ?, " +
                        "imagem_documento = ?, descricao_documento = ? WHERE id = ?",
                acaoAtualizada.getIdAluno(),
                acaoAtualizada.getIdTurma(),
                acaoAtualizada.getDataDoAtraso() != null ? Date.valueOf(acaoAtualizada.getDataDoAtraso()) : null,
                acaoAtualizada.getHoraDoAtraso() != null ? Time.valueOf(acaoAtualizada.getHoraDoAtraso()) : null,
                acaoAtualizada.getTipoDoDocumento(),
                acaoAtualizada.getJustificativa_da_ocorrencia(),
                acaoAtualizada.getObservacoes_adicionais(),
                acaoAtualizada.getTipoDoDocumento(),
                acaoAtualizada.getImagemDoDocumento(),
                acaoAtualizada.getDescricaoDocumento(),
>>>>>>> Stashed changes
                id
        );
        if (linhas == 0) {
            return "Ocorrência não encontrada.";
        }
        jdbc.update("DELETE FROM anexos WHERE id_ocorrencia = ?", id);
        salvarAnexo(id, acaoAtualizada);
        return "Ocorrência atualizada com sucesso!";
    }

    // O anexo é apagado junto pelo ON DELETE CASCADE do banco
    public String deleteAcao(Long id) {
        int linhas = jdbc.update("DELETE FROM ocorrencias WHERE id = ?", id);
        return linhas > 0 ? "Ocorrência removida com sucesso!" : "Ocorrência não encontrada.";
    }

    // Só grava o anexo se a ocorrência veio com algum dado de documento
    private void salvarAnexo(Long idOcorrencia, Acao acao) {
        if (acao.getTipoDocumento() == null && acao.getImagemDocumento() == null && acao.getDescricaoDocumento() == null) {
            return;
        }
        jdbc.update(
                "INSERT INTO anexos (id_ocorrencia, tipo_documento, imagem_documento, descricao_documento) " +
                        "VALUES (?, ?, ?, ?)",
                idOcorrencia,
                acao.getTipoDocumento(),
                acao.getImagemDocumento(),
                acao.getDescricaoDocumento()
        );
    }
}
