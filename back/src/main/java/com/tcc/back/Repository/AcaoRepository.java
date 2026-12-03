
package com.tcc.back.Repository;

import com.tcc.back.Model.Enum.Acao;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Date;
import java.sql.PreparedStatement;
import java.sql.Time;
import java.sql.Types;
import java.util.List;

@Repository
public class AcaoRepository {

    private final JdbcTemplate jdbc;

    public AcaoRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private final RowMapper<Acao> acaoRowMapper = (rs, rowNum) ->
            new Acao(
                    rs.getObject("id", Long.class),
                    rs.getObject("id_aluno", Long.class),
                    rs.getObject("id_turma", Long.class),
                    rs.getDate("data_ocorrencia") != null
                            ? rs.getDate("data_ocorrencia").toLocalDate()
                            : null,
                    rs.getTime("hora_ocorrencia") != null
                            ? rs.getTime("hora_ocorrencia").toLocalTime()
                            : null,
                    rs.getString("tipo_ocorrencia"),
                    rs.getString("justificativa"),
                    rs.getString("observacao"),
                    rs.getString("tipo_documento"),
                    rs.getBytes("imagem_documento"),
                    rs.getString("descricao_documento")
            );

    public List<Acao> getLista() {

        String sql =
                "SELECT o.id, o.id_aluno, o.id_turma, " +
                        "o.data_ocorrencia, o.hora_ocorrencia, " +
                        "o.tipo_ocorrencia, o.justificativa, o.observacao, " +
                        "a.tipo_documento, a.imagem_documento, " +
                        "a.descricao_documento " +
                        "FROM ocorrencias o " +
                        "LEFT JOIN LATERAL ( " +
                        "   SELECT tipo_documento, imagem_documento, descricao_documento " +
                        "   FROM anexos " +
                        "   WHERE id_ocorrencia = o.id " +
                        "   ORDER BY id DESC LIMIT 1 " +
                        ") a ON TRUE " +
                        "ORDER BY o.data_ocorrencia DESC, o.hora_ocorrencia DESC";

        return jdbc.query(sql, acaoRowMapper);
    }

    @Transactional
    public String addAcao(Acao acao) {

        String sql =
                "INSERT INTO ocorrencias " +
                        "(id_aluno, id_turma, data_ocorrencia, hora_ocorrencia, " +
                        "tipo_ocorrencia, justificativa, observacao) " +
                        "VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id";

        Long idOcorrencia = jdbc.queryForObject(
                sql,
                Long.class,
                acao.getIdAluno(),
                acao.getIdTurma(),
                Date.valueOf(acao.getDataOcorrencia()),
                Time.valueOf(acao.getHoraOcorrencia()),
                acao.getTipoOcorrencia(),
                acao.getJustificativa(),
                acao.getObservacao()
        );

        if (idOcorrencia == null) {
            throw new IllegalStateException(
                    "Não foi possível gerar o ID da ocorrência."
            );
        }

        if (temAnexo(acao)) {
            inserirAnexo(idOcorrencia, acao);
        }

        return "Ocorrência salva com sucesso!";
    }

    @Transactional
    public String updateAcao(Long id, Acao acao) {

        String sql =
                "UPDATE ocorrencias SET " +
                        "id_aluno = ?, id_turma = ?, data_ocorrencia = ?, " +
                        "hora_ocorrencia = ?, tipo_ocorrencia = ?, " +
                        "justificativa = ?, observacao = ? " +
                        "WHERE id = ?";

        int linhas = jdbc.update(
                sql,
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
                            "WHERE id_ocorrencia = ? " +
                            "ORDER BY id DESC LIMIT 1",
                    (rs, rowNum) -> rs.getLong("id"),
                    id
            );

            if (ids.isEmpty()) {
                inserirAnexo(id, acao);
            } else {
                atualizarAnexo(ids.get(0), acao);
            }
        }

        return "Ocorrência atualizada com sucesso!";
    }

    @Transactional
    public String deleteAcao(Long id) {

        jdbc.update(
                "DELETE FROM anexos WHERE id_ocorrencia = ?",
                id
        );

        int linhas = jdbc.update(
                "DELETE FROM ocorrencias WHERE id = ?",
                id
        );

        return linhas > 0
                ? "Ocorrência removida com sucesso!"
                : "Ocorrência não encontrada.";
    }

    private void inserirAnexo(Long idOcorrencia, Acao acao) {

        String sql =
                "INSERT INTO anexos " +
                        "(id_ocorrencia, tipo_documento, imagem_documento, descricao_documento) " +
                        "VALUES (?, ?, ?, ?)";

        jdbc.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql);

            ps.setLong(1, idOcorrencia);
            ps.setString(2, acao.getTipoDocumento());

            if (acao.getImagemDocumento() != null) {
                ps.setBytes(3, acao.getImagemDocumento());
            } else {
                ps.setNull(3, Types.BINARY);
            }

            ps.setString(4, acao.getDescricaoDocumento());

            return ps;
        });
    }

    private void atualizarAnexo(Long idAnexo, Acao acao) {

        String sql =
                "UPDATE anexos SET " +
                        "tipo_documento = ?, imagem_documento = ?, " +
                        "descricao_documento = ? WHERE id = ?";

        jdbc.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql);

            ps.setString(1, acao.getTipoDocumento());

            if (acao.getImagemDocumento() != null) {
                ps.setBytes(2, acao.getImagemDocumento());
            } else {
                ps.setNull(2, Types.BINARY);
            }

            ps.setString(3, acao.getDescricaoDocumento());
            ps.setLong(4, idAnexo);

            return ps;
        });
    }

    private boolean temAnexo(Acao acao) {
        return acao.getTipoDocumento() != null
                || acao.getImagemDocumento() != null
                || acao.getDescricaoDocumento() != null;
    }
}
