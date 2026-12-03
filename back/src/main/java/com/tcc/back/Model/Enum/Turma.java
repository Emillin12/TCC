
package com.tcc.back.Model.Enum;

import jakarta.persistence.*;

@Entity
public class Turma {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;

    private String serie;

    @Enumerated(EnumType.STRING)
    private Turno turno;

    public Turma() {
    }

    public Turma(Long id, String nome, String serie, Turno turno) {
        this.id = id;
        this.nome = nome;
        this.serie = serie;
        this.turno = turno;
    }

    public <T> Turma(long id, String nome, String serie, Turno turno, T anoLetivo) {

    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getSerie() {
        return serie;
    }

    public void setSerie(String serie) {
        this.serie = serie;
    }

    public Turno getTurno() {
        return turno;
    }

    public void setTurno(Turno turno) {
        this.turno = turno;
    }
}

