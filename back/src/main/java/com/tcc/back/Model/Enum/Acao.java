
package com.tcc.back.Model.Enum;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
public class Acao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "id_do_aluno")
    private Integer idAluno;

    @Column(name = "id_da_turma")
    private Long idTurma;

    @Column(name = "data_do_atraso")
    private LocalDate dataDoAtraso;

    @Column(name = "hora_do_atraso")
    private LocalTime horaDoAtraso;

<<<<<<< Updated upstream
    @Column(name = "tipo_ocorrencia")
    private String tipoOcorrencia;

    private String justificativa;
    private String observacao;
=======
    @Column(name = "tipo_da_ocorrencia")
    private String tipoDaOcorrencia; // "ATRASO" ou "SAIDA_ANTECIPADA"

    private String justificativa_da_ocorrencia;

    private String observacoes_adicionais;
>>>>>>> Stashed changes

    @Column(name = "tipo_do_documento")
    private String tipoDoDocumento;

    @Lob
    @Column(name = "imagem_do_documento")
    private byte[] imagemDoDocumento;

    @Column(name = "descricao")
    private String descricaoDocumento;

<<<<<<< Updated upstream
    public Acao() {
    }

    public Acao(Long id, Long idAluno, Long idTurma,
                LocalDate dataOcorrencia, LocalTime horaOcorrencia,
                String tipoOcorrencia, String justificativa,
                String observacao, String tipoDocumento,
                byte[] imagemDocumento, String descricaoDocumento) {

=======
    public Acao(Long id, String descricaoDocumento, byte[] imagemDoDocumento, String tipoDoDocumento, String observacoes_adicionais, String justificativa_da_ocorrencia, String tipoDaOcorrencia, LocalTime horaDoAtraso, LocalDate dataDoAtraso, Long idTurma, Long idAluno) {
>>>>>>> Stashed changes
        this.id = id;
        this.descricaoDocumento = descricaoDocumento;
        this.imagemDoDocumento = imagemDoDocumento;
        this.tipoDoDocumento = tipoDoDocumento;
        this.observacoes_adicionais = observacoes_adicionais;
        this.justificativa_da_ocorrencia = justificativa_da_ocorrencia;
        this.tipoDaOcorrencia = tipoDaOcorrencia;
        this.horaDoAtraso = horaDoAtraso;
        this.dataDoAtraso = dataDoAtraso;
        this.idTurma = idTurma;
        this.idAluno = idAluno;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getIdAluno() { return idAluno; }
    public void setIdAluno(Long idAluno) { this.idAluno = idAluno; }

<<<<<<< Updated upstream
    public Long getIdTurma() { return idTurma; }
    public void setIdTurma(Long idTurma) { this.idTurma = idTurma; }

    public LocalDate getDataOcorrencia() { return dataOcorrencia; }
    public void setDataOcorrencia(LocalDate dataOcorrencia) {
        this.dataOcorrencia = dataOcorrencia;
    }

    public LocalTime getHoraOcorrencia() { return horaOcorrencia; }
    public void setHoraOcorrencia(LocalTime horaOcorrencia) {
        this.horaOcorrencia = horaOcorrencia;
    }

    public String getTipoOcorrencia() { return tipoOcorrencia; }
    public void setTipoOcorrencia(String tipoOcorrencia) {
        this.tipoOcorrencia = tipoOcorrencia;
    }

    public String getJustificativa() { return justificativa; }
    public void setJustificativa(String justificativa) {
        this.justificativa = justificativa;
    }

    public String getObservacao() { return observacao; }
    public void setObservacao(String observacao) {
        this.observacao = observacao;
    }

    public String getTipoDocumento() { return tipoDocumento; }
    public void setTipoDocumento(String tipoDocumento) {
        this.tipoDocumento = tipoDocumento;
    }

    public byte[] getImagemDocumento() { return imagemDocumento; }
    public void setImagemDocumento(byte[] imagemDocumento) {
        this.imagemDocumento = imagemDocumento;
=======
    public Long getIdAluno() {
        return idAluno;
    }

    public void setIdAluno(Long idAluno) {
        this.idAluno = idAluno;
    }

    public Long getIdTurma() {
        return idTurma;
    }

    public void setIdTurma(Long idTurma) {
        this.idTurma = idTurma;
    }

    public LocalDate getDataDoAtraso() {
        return dataDoAtraso;
    }

    public void setDataDoAtraso(LocalDate dataDoAtraso) {
        this.dataDoAtraso = dataDoAtraso;
    }

    public LocalTime getHoraDoAtraso() {
        return horaDoAtraso;
    }

    public void setHoraDoAtraso(LocalTime horaDoAtraso) {
        this.horaDoAtraso = horaDoAtraso;
    }

    public String getTipoDaOcorrencia() {
        return tipoDaOcorrencia;
    }

    public void setTipoDaOcorrencia(String tipoDaOcorrencia) {
        this.tipoDaOcorrencia = tipoDaOcorrencia;
    }

    public String getJustificativa_da_ocorrencia() {
        return justificativa_da_ocorrencia;
    }

    public void setJustificativa_da_ocorrencia(String justificativa_da_ocorrencia) {
        this.justificativa_da_ocorrencia = justificativa_da_ocorrencia;
    }

    public String getObservacoes_adicionais() {
        return observacoes_adicionais;
    }

    public void setObservacoes_adicionais(String observacoes_adicionais) {
        this.observacoes_adicionais = observacoes_adicionais;
    }

    public String getTipoDoDocumento() {
        return tipoDoDocumento;
    }

    public void setTipoDoDocumento(String tipoDoDocumento) {
        this.tipoDoDocumento = tipoDoDocumento;
    }

    public byte[] getImagemDoDocumento() {
        return imagemDoDocumento;
    }

    public void setImagemDoDocumento(byte[] imagemDoDocumento) {
        this.imagemDoDocumento = imagemDoDocumento;
>>>>>>> Stashed changes
    }

    public String getDescricaoDocumento() { return descricaoDocumento; }
    public void setDescricaoDocumento(String descricaoDocumento) {
        this.descricaoDocumento = descricaoDocumento;
    }
}
