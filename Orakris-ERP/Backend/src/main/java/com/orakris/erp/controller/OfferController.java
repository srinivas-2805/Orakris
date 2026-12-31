package com.orakris.erp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.orakris.erp.dto.OfferDto;
import com.orakris.erp.service.OfferService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/offer")
@CrossOrigin(origins = "*", maxAge = 3600)
public class OfferController {

    @Autowired
    private OfferService offerService;

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleException(Exception ex){

        if(ex instanceof ResponseStatusException rse){
            return ResponseEntity.status(rse.getStatusCode()).body(rse.getReason());
        }

        if(ex instanceof MethodArgumentNotValidException ||
                ex instanceof HttpMessageNotReadableException){

            return ResponseEntity.badRequest().body("Invalid Request");
        }

        return ResponseEntity.internalServerError().body("Internal Server Error");
    }

    @PostMapping("/create")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<OfferDto> create(@Valid @RequestBody OfferDto dto){

        if(dto.getId()==null){
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(offerService.saveOffer(dto));
        }

        return ResponseEntity.ok(offerService.saveOffer(dto));
    }

    @GetMapping("/getAll")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<List<OfferDto>> getAll(){

        return ResponseEntity.ok(offerService.getAll());

    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<OfferDto> getOne(@PathVariable Long id){

        return ResponseEntity.ok(offerService.getById(id));

    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id){

        offerService.delete(id);

        return ResponseEntity.ok().build();

    }

}