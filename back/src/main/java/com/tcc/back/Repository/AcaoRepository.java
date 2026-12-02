
package com.tcc.back.Repository;

import com.tcc.back.Model.Enum.Acao;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Date;
import java.sql.Time;
import java.util.List;

@Repository
public class AcaoRepository {

    private final JdbcTemplate jdbc;

    public AcaoRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public List<Acao> getLista() {
        return jdbc.query(
                "SELECT o.id, o.id_aluno, o.id_turma, " +
                        "o.data_ocorrencia, o.hora_ocorrencia, " +
                        "o.tipo_ocorrencia, o.justificativa, o.observacao, " +
                        "a.tipo_documento, a.imagem_documento, " +
                        "a.descricao_documento " +
                        "FROM ocorrencias o " +
                        "LEFT JOIN LATERAL (" +
                        "   SELECT tipo_documento, imagem_documento, descricao_documento " +
                        "   FROM anexos " +
                        "   WHERE id_ocorrencia = o.id " +
                        "   ORDER BY id DESC LIMIT 1" +
                        ") a ON TRUE " +
                        "ORDER BY o.data_ocorrencia DESC, o.hora_ocorrencia DESC",

                (linha, numero) -> new Acao(
                        linha.getLong("id"),
                        linha.getLong("id_aluno"),
                        linha.getLong("id_turma"),
                        linha.getDate("data_ocorrencia") != null
                                ? linha.getDate("data_ocorrencia").toLocalDate() : null,
                        linha.getTime("hora_ocorrencia") != null
                                ? linha.getTime("hora_ocorrencia").toLocalTime() : null,
                        linha.getString("tipo_ocorrencia"),
                        linha.getString("justificativa"),
                        linha.getString("observacao"),
                        linha.getString("tipo_documento"),
                        linha.getBytes("imagem_documento"),
                        linha.getString("descricao_documento")
                )
        );
    }

    @Transactional
    public String addAcao(Acao acao) {

        Long idOcorrencia = jdbc.queryForObject(
                "INSERT INTO ocorrencias " +
                        "(id_aluno, id_turma, data_ocorrencia, hora_ocorrencia, " +
                        "tipo_ocorrencia, justificativa, observacao) " +
                        "VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id",

                Long.class,
                acao.getIdAluno(),
                acao.getIdTurma(),
                acao.getDataOcorrencia() != null
                        ? Date.valueOf(acao.getDataOcorrencia()) : null,
                acao.getHoraOcorrencia() != null
                        ? Time.valueOf(acao.getHoraOcorrencia()) : null,
                acao.getTipoOcorrencia(),
                acao.getJustificativa(),
                acao.getObservacao()
        );

        if (temAnexo(acao)) {
            jdbc.update(
                    "INSERT INTO anexos " +
                            "(id_ocorrencia, tipo_documento, imagem_documento, descricao_documento) " +
                            "VALUES (?, ?, ?, ?)",

                    idOcorrencia,
                    acao.getTipoDocumento(),
                    acao.getImagemDocumento(),
                    acao.getDescricaoDocumento()
            );
        }

        return "Ocorrência salva com sucesso!";
    }

    @Transactional
    public String updateAcao(Long id, Acao acao) {

        int linhas = jdbc.update(
                "UPDATE ocorrencias SET " +
                        "id_aluno = ?, id_turma = ?, data_ocorrencia = ?, " +
                        "hora_ocorrencia = ?, tipo_ocorrencia = ?, " +
                        "justificativa = ?, observacao = ? WHERE id = ?",

                acao.getIdAluno(),
                acao.getIdTurma(),
                acao.getDataOcorrencia() != null
                        ? Date.valueOf(acao.getDataOcorrencia()) : null,
                acao.getHoraOcorrencia() != null
                        ? Time.valueOf(acao.getHoraOcorrencia()) : null,
                acao.getTipoOcorrencia(),
                acao.getJustificativa(),
                acao.getObservacao(),
                id
        );

        if (linhas == 0) {
            return "Ocorrência não encontrada.";
        }

        if (temAnexo(acao)) {

            List<Long> ids = jdbc.query(
                    "SELECT id FROM anexos " +
                            "WHERE id_ocorrencia = ? ORDER BY id DESC LIMIT 1",
                    (rs, row) -> rs.getLong("id"),
                    id
            );

            if (ids.isEmpty()) {
                jdbc.update(
                        "INSERT INTO anexos " +
                                "(id_ocorrencia, tipo_documento, imagem_documento, descricao_documento) " +
                                "VALUES (?, ?, ?, ?)",
                        id,
                        acao.getTipoDocumento(),
                        acao.getImagemDocumento(),
                        acao.getDescricaoDocumento()
                );
            } else {
                jdbc.update(
                        "UPDATE anexos SET tipo_documento = ?, " +
                                "imagem_documento = ?, descricao_documento = ? " +
                                "WHERE id = ?",
                        acao.getTipoDocumento(),
                        acao.getImagemDocumento(),
                        acao.getDescricaoDocumento(),
                        ids.get(0)
                );
            }
        }

        return "Ocorrência atualizada com sucesso!";
    }

    @Transactional
    public String deleteAcao(Long id) {

        jdbc.update(
                "DELETE FROM anexos WHERE id_ocorrencia = ?", id
        );

        int linhas = jdbc.update(
                "DELETE FROM ocorrencias WHERE id = ?", id
        );

        return linhas > 0
                ? "Ocorrência removida com sucesso!"
                : "Ocorrência não encontrada.";
    }

    private boolean temAnexo(Acao acao) {
        return acao.getTipoDocumento() != null
                || acao.getImagemDocumento() != null
                || acao.getDescricaoDocumento() != null;
    }
}
