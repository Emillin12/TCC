
package com.tcc.back.Controller;

import com.tcc.back.Model.Enum.Acao;
import com.tcc.back.Service.AcaoService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/acoes")
@CrossOrigin(origins = "http://localhost:5173")
public class AcaoController {

    private final AcaoService acaoService;

    public AcaoController(AcaoService acaoService) {
        this.acaoService = acaoService;
    }

    @GetMapping
    public List<Acao> listar() {
        return acaoService.listarAcoes();
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String registrarComAnexo(
            @ModelAttribute Acao acao,
            @RequestParam(value = "arquivo", required = false) MultipartFile arquivo
    ) throws IOException {

        if (arquivo != null && !arquivo.isEmpty()) {
            acao.setImagemDocumento(arquivo.getBytes());

            if (acao.getTipoDocumento() == null || acao.getTipoDocumento().isBlank()) {
                acao.setTipoDocumento(arquivo.getContentType());
            }

            if (acao.getDescricaoDocumento() == null || acao.getDescricaoDocumento().isBlank()) {
                acao.setDescricaoDocumento(arquivo.getOriginalFilename());
            }
        }

        return acaoService.registrarAcao(acao);
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public String registrarJson(@RequestBody Acao acao) {
        return acaoService.registrarAcao(acao);
    }

    @PutMapping("/{id}")
    public String atualizar(@PathVariable Long id, @RequestBody Acao acaoAtualizada) {
        return acaoService.atualizarAcao(id, acaoAtualizada);
    }

    @DeleteMapping("/{id}")
    public String deletar(@PathVariable Long id) {
        return acaoService.deletarAcao(id);
    }
}
